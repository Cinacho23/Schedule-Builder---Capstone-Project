const { shuffle, hasConflicts } = require('../utils/scheduleHelpers');
const { checkConflict } = require('../utils/scheduleConflict');
const CapacityManager = require('./capacityManager');

class FairScheduler {
  constructor(programs, courses, season) {
    this.programs = shuffle([...programs]);
    this.courses = courses;
    this.season = season;
    this.allowedTerms = (season === 'fall') ? [1, 6, 7, 10] : (season === 'winter') ? [2, 8, 9, 10] : [];
  }

  generateSchedules(){
    const results = new Map();
    for(const program of this.programs){
        const fallReqs = program.requiredCourses.filter(cr => [1, 6, 7, 10].includes(cr.term));
        const winterReqs = program.requiredCourses.filter(cr => [2, 8, 9, 10].includes(cr.term));
        const programSchedules = {};

        if(fallReqs.length > 0){
            const capacityFall = new CapacityManager(this.courses);
            const fallSchedules = this.generateAllSchedules(fallReqs, capacityFall);
            if(fallSchedules.length > 0){
                programSchedules.fall = fallSchedules;
            } else {
                console.error(`Could not build a complete fall schedule for program ${program.id}`);
            }
        }

        if(winterReqs.length > 0){
            const capacityWinter = new CapacityManager(this.courses);
            const winterSchedules = this.generateAllSchedules(winterReqs, capacityWinter);
            if(winterSchedules.length > 0){
                programSchedules.winter = winterSchedules;
            } else{
                console.error(`Could not build a complete winter schedule for program ${program.id}`);
            }
        }

        if(Object.keys(programSchedules).length > 0){
            results.set(program.id, programSchedules);
        }
    }
    return results;
  }

    

  generateAllSchedules(reqs, capacity){
    const results = [];
    const seenSchedules = new Set();
    const reqsArr = [...reqs];
    const self = this;

    function canonical(schedule){
        return schedule.map(section => section.id).sort().join("|");
    }

    function backtrack(index, currentSchedule, currentCapacity){
        if(index === reqsArr.length){
            const canon = canonical(currentSchedule);
            if(!seenSchedules.has(canon)){
                seenSchedules.add(canon);
                results.push([...currentSchedule]);
            }
            return;
        }
        const courseReq = reqsArr[index];
        const course = self.courses[courseReq.id];
        if(!course){
            console.error(`Course ${courseReq.id} not found`);
            return;
        }
        const options = self.getCourseOptions(course, currentCapacity, courseReq.term);
        for(const option of options){
            const potentialSchedule = currentSchedule.concat(option);
            if(hasConflicts(potentialSchedule)){
                continue;
            }
            const newCapacity = currentCapacity.clone();
            let canReserve = true;
            for (const section of option){
                if(!newCapacity.reserve(section.id)){
                    canReserve = false;
                    break;
                }
            }
            if(!canReserve) continue;
            backtrack(index + 1, potentialSchedule, newCapacity);
        }
    }
    backtrack(0, [], capacity);
    return results;
  }

  getCourseOptions(course, capacity, requiredTerm){
    const lectures = course.sections.filter(section =>
        section.type === 'lecture' &&
        this.allowedTerms.includes(section.term) &&
        (section.term === requiredTerm || section.term === 10)
    );
    const options = [];
    for(const lecture of lectures){
        if(!capacity.reserve(lecture.id)) continue;
        if(lecture.linkedLabs && lecture.linkedLabs.length > 0){
            for(const labId of lecture.linkedLabs){
                const lab = course.sections.find(s =>
                    s.id === labId &&
                    s.type === 'lab' &&
                    this.allowedTerms.includes(s.term) &&
                    (s.term === requiredTerm || s.term === 10)
                );
                if(lab && capacity.reserve(lab.id)){
                    options.push([lecture, lab]);
                    capacity.release(lab.id);
                }
            }
        } else {
            options.push([lecture]);
        }
        capacity.release(lecture.id);
    }
    return options;
  }
}


module.exports = FairScheduler;