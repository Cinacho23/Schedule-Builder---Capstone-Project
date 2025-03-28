module.exports = {
    getDayDurations,
    calculateTimeDifferences,
    checkLargeGaps,
    convertTimeToMinutes,
    findEarliestAndLatestTimes,
    groupCoursesByDay,
    rankSchedule
  };
  
  function rankSchedule(schedule) {
    let rankScore = 100; // start score
    const dayDurations = getDayDurations(schedule);
    const timeDifferences = calculateTimeDifferences(schedule);
  
    // Criteria 1: Penalize based on total duration per day
    dayDurations.forEach(duration => {
      if (duration > 600) rankScore -= 15; // >10 hours
      else if (duration > 480) rankScore -= 10; // >8 hours
      else if (duration > 360) rankScore -= 5;  // >6 hours
    });
  
    // Criteria 2: Penalize if the gap between days is too short
    const timeThreshold = 1200; // threshold in minutes
    timeDifferences.forEach(diff => {
      if (diff < timeThreshold) rankScore -= 10;
    });
  
    // Criteria 3: Penalize for large gaps between classes in the same day
    rankScore += checkLargeGaps(schedule);
  
    return rankScore;
  }
  
  function getDayDurations(schedule) {
    const dayDurations = {};
    // Loop over each course
    schedule.forEach(course => {
      // Use the nested time values
      course.time.days.forEach(day => {
        if (!dayDurations[day]) {
          dayDurations[day] = { start: course.time.start, end: course.time.end };
        } else {
          // Update earliest start time
          if (course.time.start < dayDurations[day].start) {
            dayDurations[day].start = course.time.start;
          }
          // Update latest end time
          if (course.time.end > dayDurations[day].end) {
            dayDurations[day].end = course.time.end;
          }
        }
      });
    });
    // Compute durations for Monday-Friday
    const durations = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => {
      if (dayDurations[day]) {
        const startMinutes = convertTimeToMinutes(dayDurations[day].start);
        const endMinutes = convertTimeToMinutes(dayDurations[day].end);
        return endMinutes - startMinutes;
      }
      return 0;
    });
    return durations;
  }
  
  function calculateTimeDifferences(schedule) {
    const timeResults = findEarliestAndLatestTimes(schedule);
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const timeDifferences = [];
    for (let i = 0; i < days.length - 1; i++) {
      const currentDay = days[i];
      const nextDay = days[i + 1];
      const latestTime = timeResults[currentDay].latest;
      const earliestTime = timeResults[nextDay].earliest;
      if (latestTime === null || earliestTime === null) {
        timeDifferences.push(1439); // nearly a full day in minutes
        continue;
      }
      const latestMinutes = convertTimeToMinutes(latestTime);
      const earliestMinutes = convertTimeToMinutes(earliestTime);
      const remainingToday = 1439 - latestMinutes;
      timeDifferences.push(remainingToday + earliestMinutes);
    }
    return timeDifferences;
  }
  
  function findEarliestAndLatestTimes(schedule) {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const result = {};
    days.forEach(day => {
      result[day] = { earliest: null, latest: null };
    });
    schedule.forEach(course => {
      course.time.days.forEach(day => {
        const startTime = course.time.start;
        const endTime = course.time.end;
        if (result[day].earliest === null || startTime < result[day].earliest) {
          result[day].earliest = startTime;
        }
        if (result[day].latest === null || endTime > result[day].latest) {
          result[day].latest = endTime;
        }
      });
    });
    return result;
  }
  
  function convertTimeToMinutes(time) {
    if (!time) return 0;
    const parts = time.split(":");
    if (parts.length !== 2) return 0;
    const [hours, minutes] = parts.map(num => parseInt(num, 10));
    return hours * 60 + minutes;
  }
  
  function groupCoursesByDay(schedule) {
    const coursesByDay = {};
    schedule.forEach(course => {
      course.time.days.forEach(day => {
        if (!coursesByDay[day]) {
          coursesByDay[day] = [];
        }
        coursesByDay[day].push(course);
      });
    });
    return coursesByDay;
  }
  
  function checkLargeGaps(schedule) {
    let gapPenalty = 0;
    const grouped = groupCoursesByDay(schedule);
    Object.entries(grouped).forEach(([day, courses]) => {
      // Sort courses by start time
      courses.sort((a, b) => a.time.start.localeCompare(b.time.start));
      for (let i = 0; i < courses.length - 1; i++) {
        const currentEnd = convertTimeToMinutes(courses[i].time.end);
        const nextStart = convertTimeToMinutes(courses[i + 1].time.start);
        const gap = nextStart - currentEnd;
        if (gap > 180) {
          gapPenalty -= 5;
        }
      }
    });
    return gapPenalty;
  }
  