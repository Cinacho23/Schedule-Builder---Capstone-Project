const { shuffle } = require('../utils/scheduleHelpers');
const { rankSchedule } = require('../utils/rankSchedule');

function optimizeSchedules(scheduleSets, courses){
    const capacities = {};
    for(const course of Object.values(courses)){
        for(const section of course.sections){
            capacities[section.id] = section.capacity;
        }
    }

    let allSchedules = [];
    for(const [program, seasonObj] of Object.entries(scheduleSets)){
        for(const [season, schedules] of Object.entries(seasonObj)){
            for(const schedule of schedules){
                const canon = schedule.map(sec => sec.id).sort().join("|");
                const rankScore = rankSchedule(schedule);
                allSchedules.push({ program, season, schedule, canon, rankScore });
            }
        }
    }

    allSchedules.sort((a, b) => b.rankScore - a.rankScore);

    function maxCopies(schedule){
        let m = Infinity;
        for(const section of schedule){
            if(capacities[section.id] === undefined) continue;
            m = Math.min(m, capacities[section.id]);
        }
        return m;
    }

    const assignment = new Map();
    let progress = true;
    while(progress){
        progress = false;
        for(const sch of allSchedules){
            const copies = maxCopies(sch.schedule);
            if(copies > 0){
                for(const section of sch.schedule){
                    capacities[section.id] -= 1;
                }
                const key = sch.canon + "|" + sch.program + "|" + sch.season;
                if(assignment.has(key)){
                    assignment.get(key).count += 1;
                } else{
                    assignment.set(key, {
                        schedule: sch.schedule,
                        count: 1,
                        program: sch.program,
                        season: sch.season,
                        canon: sch.canon,
                        rankScore: sch.rankScore
                    });
                }
                progress = true;
            }
        }
    }

    const summary = {};
    for(const { program, season, count, canon } of assignment.values()){
        const key = `${program}|${season}`;
        if(!summary[key]){
            summary[key] = { totalCopies: 0, variants: {} };
        }
        summary[key].totalCopies += count;
        summary[key].variants[canon] = (summary[key].variants[canon] || 0) + count;
    }
    return {assignment, remainingCapacities: capacities, summary };
}

//     const assignment = new Map();
//     let progress = true;
//     while(progress){
//         progress = false;
//         allSchedules = shuffle(allSchedules);
//         for(const sch of allSchedules){
//             const copies = maxCopies(sch.schedule);
//             if(copies > 0){
//                 for(const section of sch.schedule){
//                     capacities[section.id] -= 1;
//                 }

//                 const key = sch.canon + "|" + sch.program + "|" + sch.season;
//                 if(assignment.has(key)){
//                     assignment.get(key).count += 1;
//                 } else{
//                     assignment.set(key, {
//                         schedule: sch.schedule,
//                         count: 1,
//                         program: sch.program,
//                         season: sch.season,
//                         canon: sch.canon
//                     });
//                 }
//                 progress = true;
//             }
//         }
//     }

//     const summary = {};
//     for(const { program, season, count, canon } of assignment.values()){
//         const key = `${program}|${season}`;
//         if(!summary[key]){
//             summary[key] = { totalCopies: 0, variants: {}};
//         }
//         summary[key].totalCopies += count;
//         summary[key].variants[canon] = (summary[key].variants[canon] || 0) + count;
//     }
//     return { assignment, remainingCapacities: capacities, summary };
// }

module.exports = { optimizeSchedules };