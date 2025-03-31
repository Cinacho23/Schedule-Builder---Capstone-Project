const { shuffle, hasConflicts } = require('../utils/scheduleHelpers');
const CapacityManager = require('./capacityManager');

class FairScheduler {
  constructor(programs, courses, season) {
    this.programs = shuffle([...programs]);
    this.courses = courses;
    this.season = season;
    this.allowedTerms = (season === 'fall') ? [1, 6, 7, 10] : (season === 'winter') ? [2, 8, 9, 10] : [];
    console.log("Creating FairScheduler with season:", season, "allowedTerms:", this.allowedTerms);
  }

  generateSchedules(){
    const results = new Map();
    for(const program of this.programs){
        const validRequiredCourses = program.requiredCourses.filter(cr => {
            if(this.courses[cr.id] === undefined){
                console.warn(`Skipping required course ${cr.id} for program ${program.id} because it is missing in CSV data`);
                return false;
            }
            return true;
        });

        const fallReqs = validRequiredCourses.filter(cr => [1, 6, 7, 10].includes(cr.term));
        const winterReqs = validRequiredCourses.filter(cr => [2, 8, 9, 10].includes(cr.term));
        const programSchedules = {};

        if(fallReqs.length > 0){
            const capacityFall = new CapacityManager(this.courses);
            const fallSchedules = this.generateAllSchedules(fallReqs, capacityFall);
            if(fallSchedules.length > 0){
                programSchedules.fall = fallSchedules;
                console.log(`Built ${fallSchedules.length} fall schedules for program ${program.id}`);
            } else {
                console.error(`Could not build a complete fall schedule for program ${program.id}`);
            }
        }

        if(winterReqs.length > 0){
            const capacityWinter = new CapacityManager(this.courses);
            const winterSchedules = this.generateAllSchedules(winterReqs, capacityWinter);
            if(winterSchedules.length > 0){
                programSchedules.winter = winterSchedules;
                console.log(`Built ${winterSchedules.length} winter schedules for program ${program.id}`);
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
            backtrack(index + 1, currentSchedule, currentCapacity);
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

    if(results.length > 0){
    //    console.log("Sample schedule generated:", results[0]);
    } else {
        console.warn("No schedules generated for the given requirements.");
    }

    return results;
  }

  getCourseOptions(course, capacity, requiredTerm){
   // console.log("Course", course.code, "raw sections:", course.sections);
  //  console.log("Allowed terms:", this.allowedTerms, "Required term:", requiredTerm);
  console.log(`\nProcessing course ${course.code} (requiredTerm: ${requiredTerm}, season: ${this.season})`);
  console.log(`Allowed terms: ${this.allowedTerms}`);
  console.log("Sections:", course.sections.map(s => 
    `${s.id} (term ${s.term}, type ${s.type})`
  ));

    const lectures = course.sections.filter(section =>
        (section.type === 'lecture' || section.type === 'lec') &&
        this.allowedTerms.includes(section.term) &&
        (section.term === requiredTerm || section.term === 10)
    );
   //   console.log(`Filtered lectures:`, lectures.map(l => l.id));
    const options = [];
    for(const lecture of lectures){
        if(!capacity.reserve(lecture.id)) continue;

        let labs = [];
        let tutorials = [];

        if(lecture.linkedLabs && lecture.linkedLabs.length > 0){
            labs = lecture.linkedLabs
                .map(labId => course.sections.find(s => s.id === labId))
                .filter(s => s && capacity.reserve(s.id));
        }
        if(lecture.linkedTutorials && lecture.linkedTutorials.length > 0){
            tutorials = lecture.linkedTutorials
                .map(tutId => course.sections.find(s => s.id === tutId))
                .filter(s => s && capacity.reserve(s.id));
        }

        if(labs.length > 0 && tutorials.length > 0){
            for (const lab of labs){
                for(const tut of tutorials){
                    options.push([lecture, lab, tut]);
                    capacity.release(tut.id);
                }
                capacity.release(lab.id);
            }
        } else if (labs.length > 0) {
            for (const lab of labs) {
                options.push([lecture, lab]);
                capacity.release(lab.id);
            }
        } else if (tutorials.length > 0) {
            for (const tut of tutorials) {
                options.push([lecture, tut]);
                capacity.release(tut.id);
            }
        } else{
            options.push([lecture]);
        }
        capacity.release(lecture.id);
    }
 //   console.log(`Options for course ${course.code} (requiredTerm: ${requiredTerm}):`, options);
    return options;
  }
}


module.exports = FairScheduler;