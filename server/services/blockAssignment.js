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
               // if(!unique[canon] || unique[canon].rankScore < schedule.rankScore){
                if(!unique[canon]){
                    unique[canon] = schedule;
                }
            });
            const uniqueSchedules = Object.values(unique);

            uniqueSchedules.sort((a, b) => b.rankScore - a.rankScore);

            finalBlocks[prog][season] = uniqueSchedules.map((schedule, idx) => {
                let blockCapacity = Infinity;
                schedule.forEach(sec => {
                    blockCapacity = Math.min(blockCapacity, sec.capacity);
                });
                return { schedule, capacity: blockCapacity, variant: idx + 1 };
            });
        });
    }
    return finalBlocks;
}

function assignStudentsToBlocks(students, finalBlocks){
    const shuffled = shuffle([...students]);
    const assignments = [];
    const assignedCount = {};

    try{
    shuffled.forEach(student => {
        const prog = student.Program || student.program;
        if(!assignedCount[prog]){
            assignedCount[prog] = { fall: 0, winter: 0};
        }
        const assignObj = { student };
        ['fall', 'winter'].forEach(season => {
            if(finalBlocks[prog] && finalBlocks[prog][season] && Array.isArray(finalBlocks[prog][season]) && finalBlocks[prog][season].length > 0){
                const chosenBlock = finalBlocks[prog][season][0];
                if(assignedCount[prog][season] < chosenBlock.capacity){
                    assignObj[season + 'Schedule'] = chosenBlock.schedule;
                    assignObj[season + 'Variant'] = chosenBlock.variant;
                    assignedCount[prog][season]++;
                } else{
                    assignObj[season + 'Schedule'] = null;
                    console.warn(`Capacity exceeded for ${prog} ${season}`);
                }
            } else {
                console.warn(`No block available for program ${prog} season ${season}`);
                assignObj[season + 'Schedule'] = null;
            }
        });
        assignments.push(assignObj);
    });
} catch (e){
    console.error("Error in assignStudentsToBlocks:", e);
}
    return assignments;
}

module.exports = { selectFinalBlocks, assignStudentsToBlocks };