module.exports = {getDayDurations, calculateTimeDifferences, checkLargeGaps, convertTimeToMinutes, findEarliestAndLatestTimes, groupCoursesByDay, rankSchedule};


function rankSchedule(schedule) {
    let rankScore = 100; //consider a larger value, we don't want -ve values.
    const dayDurations = getDayDurations(schedule);
    const timeDifferences = calculateTimeDifferences(schedule); // Get the time differences between days

    //Criteria 1: Apply penalties based on duration thresholds (how long does a student have to spend in school)
    dayDurations.forEach(duration => {
        if (duration > 600) rankScore -= 15; // More than 10 hours
        else if (duration > 480) rankScore -= 10; // More than 8 hours
        else if (duration > 360) rankScore -= 5; // More than 6 hours
    });

    //Criteria 2: Apply penalties based on late end times and early start times for students
    const timeThreshold = 1200 //Set your threshold for time difference (in minutes)
    timeDifferences.forEach((timeDifference) => {
        if (timeDifference < timeThreshold) {
            rankScore -= 10; // Deduct marks if the time difference is below the threshold
        }
    });

    //Criteria 3: Apply penalties on large gaps between classes
    rankScore += checkLargeGaps(schedule);

    return rankScore;
}

function getDayDurations(schedule) {
    const dayDurations = {};
    
    // Go through each course and calculate the earliest start and latest end time for each day
    schedule.forEach(course => {
        course.days.forEach(day => {
            if (!dayDurations[day]) {
                dayDurations[day] = { start: course.start_time, end: course.end_time };
            } else {
                // Update earliest start time and latest end time for each day
                if (course.start_time < dayDurations[day].start) {
                    dayDurations[day].start = course.start_time;
                }
                if (course.end_time > dayDurations[day].end) {
                    dayDurations[day].end = course.end_time;
                }
            }
        });
    });

    // Calculate duration for each day (end - start) and return as an array
    const durations = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => {
        if (dayDurations[day]) {
            const startMinutes = convertTimeToMinutes(dayDurations[day].start);
            const endMinutes = convertTimeToMinutes(dayDurations[day].end);
            return endMinutes - startMinutes; // Calculate duration in minutes
        }
        return 0; // In case there's no course on a particular day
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

        // Handle missing classes on a day
        if (latestTime === null || earliestTime === null) {
            timeDifferences.push(1439); // Full day difference (24 hours minus 1 minute)
            continue;
        }

        // Convert times to minutes
        const latestTimeMinutes = convertTimeToMinutes(latestTime);
        const earliestTimeMinutes = convertTimeToMinutes(earliestTime);

        // Calculate time difference
        const remainingMinutesInCurrentDay = 1439 - latestTimeMinutes;
        const timeDifference = remainingMinutesInCurrentDay + earliestTimeMinutes;

        timeDifferences.push(timeDifference);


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
        course.days.forEach(day => {
            const startTime = course.start_time;
            const endTime = course.end_time;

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
    if(!time) return null;
    const [hours, minutes] = time.split(":").map(num => parseInt(num, 10));

    // Validate hours and minutes are integers and within valid ranges
    if (
        isNaN(hours) || isNaN(minutes) ||
        !Number.isInteger(hours) || !Number.isInteger(minutes) ||
        hours < 0 || hours > 23 ||
        minutes < 0 || minutes > 59
    ) {
        return null; // Return null for invalid times
    }

    return (hours * 60) + minutes;
}

function groupCoursesByDay(schedule) {
    const coursesByDay = {};

    schedule.forEach(course => {
        course.days.forEach(day => {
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
    const groupedCourses = groupCoursesByDay(schedule);

    Object.entries(groupedCourses).forEach(([day, courses]) => {
        // Sort courses by start_time
        courses.sort((a, b) => a.start_time.localeCompare(b.start_time));

        for (let i = 0; i < courses.length - 1; i++) {
            const currentEndTime = parseInt(courses[i].end_time.split(":")[0]) * 60 + parseInt(courses[i].end_time.split(":")[1]);
            const nextStartTime = parseInt(courses[i + 1].start_time.split(":")[0]) * 60 + parseInt(courses[i + 1].start_time.split(":")[1]);

            const gap = nextStartTime - currentEndTime;

            if (gap > 180) {
                gapPenalty -= 5; // Reduce score for large gaps
            }
        }
    });

    return gapPenalty;
}

// Sample Schedule
const sampleSchedule = [
    { code: "MATH1004A", days: ["Monday", "Wednesday"], start_time: "10:05", end_time: "11:35" },
    { code: "PHYS1001B", days: ["Tuesday", "Thursday"], start_time: "08:30", end_time: "10:00" },
    { code: "COMP1405A", days: ["Wednesday", "Friday"], start_time: "13:00", end_time: "14:30" },
    { code: "CHEM1101A", days: ["Tuesday", "Thursday"], start_time: "11:35", end_time: "13:00" },
    { code: "ECOR1051A", days: ["Friday"], start_time: "08:30", end_time: "10:00" },
    { code: "ELEC2501B", days: ["Tuesday", "Thursday"], start_time: "16:00", end_time: "17:30" }
];

//console.log(findEarliestAndLatestTimes(sampleSchedule));

// Example usage
//console.log(rankSchedule(sampleSchedule));
//console.log(getDayDurations(sampleSchedule));

console.log(groupCoursesByDay(sampleSchedule));

const sampleSchedule2 = [
    { code: "MATH1004A", days: ["Monday", "Wednesday"], start_time: "10:05", end_time: "11:35" },
    { code: "PHYS1001B", days: ["Tuesday", "Thursday"], start_time: "08:30", end_time: "10:00" },
    { code: "COMP1405A", days: ["Wednesday", "Friday"], start_time: "13:00", end_time: "14:30" },
    { code: "CHEM1101A", days: ["Tuesday", "Thursday"], start_time: "11:35", end_time: "13:00" },
    { code: "ECOR1051A", days: ["Friday"], start_time: "08:30", end_time: "10:00" },
    { code: "ELEC2501B", days: ["Tuesday", "Thursday"], start_time: "17:00", end_time: "18:30" } // Large gap on Tuesday (13:00 to 17:00)
];

console.log(rankSchedule(sampleSchedule2));

const schedule = [
    { days: ["Monday"], start_time: "08:00", end_time: "09:00" },
    { days: ["Monday"], start_time: "14:00", end_time: "15:00" }, // 5-hour gap
];

console.log(rankSchedule(schedule));






