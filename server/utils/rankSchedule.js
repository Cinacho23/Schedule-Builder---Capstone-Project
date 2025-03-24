function rankSchedule(schedule) {
    let rankScore = 100;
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

    //Criteria 3: Apply penalties on large gaps between classes?

    return rankScore;
}

function getDayDurations(schedule) {
    const dayDurations = {};
    
    // Go through each course and calculate the earliest start and latest end time for each day
    schedule.forEach(course => {
        course.time.days.forEach(day => {
            if (!dayDurations[day]) {
                dayDurations[day] = { start: course.time.start, end: course.time.end };
            } else {
                // Update earliest start time and latest end time for each day
                if (course.time.start < dayDurations[day].start) {
                    dayDurations[day].start = course.time.start;
                }
                if (course.time.end > dayDurations[day].end) {
                    dayDurations[day].end = course.time.end;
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
    
    // Loop through each consecutive pair of days
    for (let i = 0; i < days.length - 1; i++) {
        const currentDay = days[i];
        const nextDay = days[i + 1];
        
        const latestTime = timeResults[currentDay].latest;
        const earliestTime = timeResults[nextDay].earliest;

        // Convert times to minutes for comparison
        const latestTimeMinutes = convertTimeToMinutes(latestTime);
        const earliestTimeMinutes = convertTimeToMinutes(earliestTime);

        // Calculate the time remaining in the current day (from latest time to 11:59 PM)
        const remainingMinutesInCurrentDay = 1439 - latestTimeMinutes;

        // Calculate the total time difference by adding remaining minutes of the current day and the earliest time of the next day
        const timeDifference = remainingMinutesInCurrentDay + earliestTimeMinutes;
        
        //console.log(`Time difference between ${currentDay} and ${nextDay}: ${timeDifference} minutes`);

        // Store the result in the timeDifferences array
        timeDifferences.push(timeDifference);
    }

    return timeDifferences;
}


       

function findEarliestAndLatestTimes(schedule) {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const result = {};

    // Initialize the result object with extreme times
    days.forEach(day => {
        result[day] = { earliest: "23:59", latest: "00:00" };
    });

    schedule.forEach(course => {
        course.time.days.forEach(day => {
            const startTime = course.time.start;
            const endTime = course.time.end;

            // Update earliest start time
            if (startTime < result[day].earliest) {
                result[day].earliest = startTime;
            }

            // Update latest end time
            if (endTime > result[day].latest) {
                result[day].latest = endTime;
            }
        });
    });

    return result;
}



// Function to convert time in HH:MM format to minutes
function convertTimeToMinutes(time) {
    if(!time){
        console.warn("Missing time value, defaulting to 0 minutes");
        return 0;
    }
    const parts = time.split(":");
    if(parts.length !== 2){
        console.warn(`Time "${time}" is not in expected HH:MM format, default to 0 minutes`);
        return 0;
    }
    const [hours, minutes] = parts.map(num => parseInt(num, 10));
    return (hours * 60) + minutes;
}

module.exports = { rankSchedule };

// Sample Schedule
// const sampleSchedule = [
//     { code: "MATH1004A", days: ["Monday", "Wednesday"], start_time: "10:05", end_time: "11:35" },
//     { code: "PHYS1001B", days: ["Tuesday", "Thursday"], start_time: "08:30", end_time: "10:00" },
//     { code: "COMP1405A", days: ["Wednesday", "Friday"], start_time: "13:00", end_time: "14:30" },
//     { code: "CHEM1101A", days: ["Tuesday", "Thursday"], start_time: "11:35", end_time: "13:00" },
//     { code: "ECOR1051A", days: ["Friday"], start_time: "08:30", end_time: "10:00" },
//     { code: "ELEC2501B", days: ["Tuesday", "Thursday"], start_time: "16:00", end_time: "17:30" }
// ];

//console.log(findEarliestAndLatestTimes(sampleSchedule));

// Example usage
// console.log(rankSchedule(sampleSchedule));
// console.log(getDayDurations(sampleSchedule));





// const longSchedule = [
//     {code: "MATH1004A", days: ["Monday", "Wednesday"], start_time: "08:00", end_time: "10:30"},
//     {code: "PHYS1001B", days: ["Tuesday", "Thursday"], start_time: "09:00", end_time: "11:30"},
//     {code: "COMP1405A", days: ["Wednesday", "Friday"], start_time: "13:30", end_time: "16:00"},
//     {code: "CHEM1101A", days: ["Monday", "Friday"], start_time: "10:00", end_time: "13:15"},
//     {code: "ECOR1051A", days: ["Tuesday", "Thursday"], start_time: "14:00", end_time: "16:30"},
//     {code: "ELEC2501B", days: ["Monday", "Thursday"], start_time: "16:30", end_time: "19:00"}];

// console.log("Rank Score for Long Schedule:", rankSchedule(longSchedule));

// console.log("Rank Score:", rankSchedule(sampleSchedule));

// const shortSchedule = [
//     {
//         code: "MATH1004A",
//         days: ["Monday"],
//         start_time: "08:00",
//         end_time: "09:30"
//     },
//     {
//         code: "PHYS1001B",
//         days: ["Tuesday"],
//         start_time: "07:45",
//         end_time: "09:15"
//     }
// ];

// console.log("Rank Score for Short Schedule:", rankSchedule(shortSchedule));

// const shortGapSchedule = [
//     {
//         code: "MATH1004A",
//         days: ["Monday"],
//         start_time: "18:30",
//         end_time: "20:30"
//     },
//     {
//         code: "PHYS1001B",
//         days: ["Tuesday"],
//         start_time: "06:30",
//         end_time: "08:00"
//     }
// ];

// console.log("Rank Score for Short Gap Schedule:", rankSchedule(shortGapSchedule));

