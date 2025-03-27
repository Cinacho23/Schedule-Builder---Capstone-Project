const { shuffle } = require('../utils/scheduleHelpers');
const { rankSchedule } = require('../utils/rankSchedule');

function selectFinalBlocks(scheduleSets, courses){
    const finalBlocks = {};
    for(const prog in scheduleSets){
        finalBlocks[prog] = {};
        ['fall', 'winter'].forEach(season => {
            const schedules = scheduleSets[prog][season];
            if(!schedules || schedules.length === 0) return;

            const unique = {};
            schedules.forEach(schedule => {
                const canon = schedule.map(sec => sec.id).sort().join("|");
                if(!unique[canon] || unique[canon].rankScore < schedule.rankScore){
                    unique[canon] = schedule;
                }
            });
            const uniqueSchedules = Object.values(unique);

            uniqueSchedules.sort((a, b) => b.rankScore - a.rankScore);

            const chosenSchedule = uniqueSchedules[0];

            let blockCapacity = Infinity;
            chosenSchedule.forEach(sec => {
                blockCapacity = Math.min(blockCapacity, sec.capacity);
            });
            finalBlocks[prog][season] = { schedule: chosenSchedule, capacity: blockCapacity };
        });
    }
    return finalBlocks;
}

function assignStudentsToBlocks(students, finalBlocks){
    const shuffled = shuffle([...students]);
    const assignments = [];
    const assignedCount = {};

    shuffled.forEach(student => {
        const prog = student.Program || student.program;
        if(!assignedCount[prog]){
            assignedCount[prog] = { fall: 0, winter: 0};
        }
        const assignObj = { student };
        ['fall', 'winter'].forEach(season => {
            if(finalBlocks[prog] && finalBlocks[prog][season]){
                const cap = finalBlocks[prog][season].capacity;
                if(assignedCount[prog][season] < cap){
                    assignObj[season + 'Schedule'] = finalBlocks[prog][season].schedule;
                    assignedCount[prog][season]++;
                } else{
                    assignObj[season + 'Schedule'] = null;
                }
            } else {
                assignObj[season + 'Schedule'] = null;
            }
        });
        assignments.push(assignObj);
    });
    return assignments;
}

module.exports = { selectFinalBlocks, assignStudentsToBlocks };