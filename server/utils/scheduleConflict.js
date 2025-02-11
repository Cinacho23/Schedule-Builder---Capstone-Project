function checkConflict(courseA, courseB) {
    // checks if inputs are valid
    if(!courseA || !courseB || !isCourseValid(courseA) || !isCourseValid(courseB)){
        return -1; // error code
    }

    // checks if courses share any days
    if (!haveCommonDays(courseA.days, courseB.days)) {
        return 1;
    }

    // converts times to minutes ie "13:05" becomes 785 mins
    const [startA, endA] = parseTimes(courseA);
    const [startB, endB] = parseTimes(courseB);

    // checks time overlap
    if(timesOverlap(startA, endA, startB, endB)){
        return 0; // this means a conflict exists
    }

    return 1; // this means no conflict!
}


// Checks if course has all the required properties
function isCourseValid(course){
    return !!(
        course?.code &&
        Array.isArray(course.days) &&
        course.start_time &&
        course.end_time &&
        isValidTime(course.start_time) &&
        isValidTime(course.end_time)
    );
}

// checks if two arrays of days have any overlap
function haveCommonDays(daysA, daysB){
    return daysA.some(day => daysB.includes(day));
}


function timesOverlap(startA, endA, startB, endB){
    return startA < endB && startB < endA;
}

function parseTimes(course){
    return [
        timeToMinutes(course.start_time),
        timeToMinutes(course.end_time)
    ];
}

// converts "HH:mm" to total minutes
function timeToMinutes(timeStr){
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
}

// validates time format using regular expression
function isValidTime(timeStr) {
    return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeStr);
}

module.exports = { checkConflict };