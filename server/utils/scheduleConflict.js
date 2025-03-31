function isCourseValid(course) {
    return !!(
      course.code &&
      Array.isArray(course.days) &&
      course.start_time &&
      course.end_time &&
      isValidTime(course.start_time) &&
      isValidTime(course.end_time)
    );
  }
  
  function isValidTime(timeStr) {
    return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeStr);
  }
  
  function haveCommonDays(daysA, daysB) {
    return daysA.some(day => daysB.includes(day));
  }
  
  function timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }
  
  function timesOverlap(startA, endA, startB, endB) {
    return startA < endB && startB < endA;
  }
  
  function parseTimes(course) {
    return [
      timeToMinutes(course.start_time),
      timeToMinutes(course.end_time)
    ];
  }
  
  function checkConflict(courseA, courseB) {
    // Ensure both objects are valid for checking
    if (!courseA || !courseB || !isCourseValid(courseA) || !isCourseValid(courseB)) {
      return -1; // error code if invalid
    }

    if(courseA.code === courseB.code){
        return 1;
    }

    if ((courseA.term == 6 && courseB.term === 7) || (courseA.term === 7 && courseB.term === 6)){
      return 1;
    }

    if((courseA.term === 8 && courseB.term === 9) || (courseA.term === 9 && courseB.term === 8)){
      return 1;
    }
  
    // If they do not share any days, there is no conflict.
    if (!haveCommonDays(courseA.days, courseB.days)) {
      return 1;
    }
  
    const [startA, endA] = parseTimes(courseA);
    const [startB, endB] = parseTimes(courseB);
  
    return timesOverlap(startA, endA, startB, endB) ? 0 : 1;
  }
  
  module.exports = { checkConflict };