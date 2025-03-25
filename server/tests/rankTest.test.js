const { calculateTimeDifferences, findEarliestAndLatestTimes, convertTimeToMinutes, groupCoursesByDay, checkLargeGaps, getDayDurations, rankSchedule } = require("../utils/rankSchedule");



describe("getDayDurations", () => {
    test("should calculate durations correctly for a given schedule", () => {
        const schedule = [
            { days: ["Monday", "Wednesday"], start_time: "08:30", end_time: "10:00" },
            { days: ["Monday", "Friday"], start_time: "09:00", end_time: "11:00" },
            { days: ["Tuesday"], start_time: "10:00", end_time: "12:00" },
            { days: ["Wednesday"], start_time: "09:30", end_time: "11:30" }
        ];

        const expectedDurations = [
            150, // Monday (08:30 - 11:00)
            120, // Tuesday (10:00 - 12:00)
            180, // Wednesday (08:30 - 11:30)
            0,   // Thursday (no classes)
            120  // Friday (09:00 - 11:00)
        ];

        expect(getDayDurations(schedule)).toEqual(expectedDurations);
    });

    test("should return all zeros when schedule is empty", () => {
        expect(getDayDurations([])).toEqual([0, 0, 0, 0, 0]);
    });

    test("should handle a single-day schedule correctly", () => {
        const schedule = [
            { days: ["Tuesday"], start_time: "14:00", end_time: "16:30" }
        ];

        const expectedDurations = [
            0,   // Monday
            150, // Tuesday (14:00 - 16:30)
            0,   // Wednesday
            0,   // Thursday
            0    // Friday
        ];

        expect(getDayDurations(schedule)).toEqual(expectedDurations);
    });
});

describe("calculateTimeDifferences", () => {
    test("should return correct time differences between days", () => {
        const sampleSchedule = [
            { days: ["Monday"], start_time: "10:00", end_time: "12:00" },
            { days: ["Tuesday"], start_time: "08:30", end_time: "10:30" },
            { days: ["Wednesday"], start_time: "09:00", end_time: "11:00" },
            { days: ["Friday"], start_time: "14:00", end_time: "16:00" }
        ];

        const expectedDifferences = [
            1229, // Monday (12:00) -> Tuesday (08:30)
            1349, // Tuesday (10:30) -> Wednesday (09:00)
            1439, // Wednesday (11:00) -> Thursday (no class, defaults to 23:59)
            1439   // Thursday (23:59) -> Friday (14:00)
        ];

        expect(calculateTimeDifferences(sampleSchedule)).toEqual(expectedDifferences);
    });

    test("should return max time difference if no classes on next day", () => {
        const schedule = [{ days: ["Monday"], start_time: "14:00", end_time: "16:00" }];

        const expectedDifferences = [
            1439, // Monday -> Tuesday (no class)
            1439, // Tuesday -> Wednesday (no class)
            1439, // Wednesday -> Thursday (no class)
            1439  // Thursday -> Friday (no class)
        ];

        expect(calculateTimeDifferences(schedule)).toEqual(expectedDifferences);
    });

    test("should handle empty schedule", () => {
        expect(calculateTimeDifferences([])).toEqual([1439, 1439, 1439, 1439]);
    });
});


describe("findEarliestAndLatestTimes", () => {
    test("should return correct earliest and latest times for a full schedule", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "11:00" },
            { days: ["Monday"], start_time: "13:00", end_time: "15:00" },
            { days: ["Tuesday"], start_time: "10:00", end_time: "12:00" },
            { days: ["Wednesday"], start_time: "08:30", end_time: "09:30" },
            { days: ["Wednesday"], start_time: "14:00", end_time: "16:00" },
            { days: ["Friday"], start_time: "11:30", end_time: "13:30" },
        ];

        const expected = {
            Monday: { earliest: "09:00", latest: "15:00" },
            Tuesday: { earliest: "10:00", latest: "12:00" },
            Wednesday: { earliest: "08:30", latest: "16:00" },
            Thursday: { earliest: null, latest: null },
            Friday: { earliest: "11:30", latest: "13:30" },
        };

        expect(findEarliestAndLatestTimes(schedule)).toEqual(expected);
    });

    test("should handle an empty schedule", () => {
        const schedule = [];
        const expected = {
            Monday: { earliest: null, latest: null },
            Tuesday: { earliest: null, latest: null },
            Wednesday: { earliest: null, latest: null },
            Thursday: { earliest: null, latest: null },
            Friday: { earliest: null, latest: null },
        };

        expect(findEarliestAndLatestTimes(schedule)).toEqual(expected);
    });

    test("should handle a schedule with classes only on one day", () => {
        const schedule = [
            { days: ["Wednesday"], start_time: "10:00", end_time: "12:30" },
            { days: ["Wednesday"], start_time: "14:00", end_time: "17:00" },
        ];

        const expected = {
            Monday: { earliest: null, latest: null },
            Tuesday: { earliest: null, latest: null },
            Wednesday: { earliest: "10:00", latest: "17:00" },
            Thursday: { earliest: null, latest: null },
            Friday: { earliest: null, latest: null },
        };

        expect(findEarliestAndLatestTimes(schedule)).toEqual(expected);
    });

    test("should correctly handle classes spanning multiple days", () => {
        const schedule = [
            { days: ["Monday", "Wednesday"], start_time: "08:30", end_time: "10:00" },
            { days: ["Monday", "Wednesday"], start_time: "14:00", end_time: "16:00" },
        ];

        const expected = {
            Monday: { earliest: "08:30", latest: "16:00" },
            Tuesday: { earliest: null, latest: null },
            Wednesday: { earliest: "08:30", latest: "16:00" },
            Thursday: { earliest: null, latest: null },
            Friday: { earliest: null, latest: null },
        };

        expect(findEarliestAndLatestTimes(schedule)).toEqual(expected);
    });

    test("should correctly handle single class days with earliest and latest being the same", () => {
        const schedule = [
            { days: ["Friday"], start_time: "13:00", end_time: "13:00" },
        ];

        const expected = {
            Monday: { earliest: null, latest: null },
            Tuesday: { earliest: null, latest: null },
            Wednesday: { earliest: null, latest: null },
            Thursday: { earliest: null, latest: null },
            Friday: { earliest: "13:00", latest: "13:00" },
        };

        expect(findEarliestAndLatestTimes(schedule)).toEqual(expected);
    });
});



describe("convertTimeToMinutes", () => {
    test("should correctly convert valid HH:MM times to minutes", () => {
        expect(convertTimeToMinutes("00:00")).toBe(0);       // Midnight
        expect(convertTimeToMinutes("01:30")).toBe(90);      // 1 hour 30 minutes
        expect(convertTimeToMinutes("12:00")).toBe(720);     // Noon
        expect(convertTimeToMinutes("23:59")).toBe(1439);    // Last minute of the day
    });

    test("should handle single-digit hour and minute formats", () => {
        expect(convertTimeToMinutes("5:5")).toBe(305);       // 5 hours 5 minutes
        expect(convertTimeToMinutes("9:09")).toBe(549);      // 9 hours 9 minutes
    });

    test("should return null for invalid inputs", () => {
        expect(convertTimeToMinutes(null)).toBeNull();
        expect(convertTimeToMinutes("")).toBeNull();
        expect(convertTimeToMinutes(undefined)).toBeNull();
    });

    test("should handle invalid time formats gracefully", () => {
        expect(convertTimeToMinutes("invalid")).toBeNull();  // Invalid time format
        expect(convertTimeToMinutes("25:00")).toBeNull();    // Out of range hours
        expect(convertTimeToMinutes("12:60")).toBeNull();    // Out of range minutes
        expect(convertTimeToMinutes("12:61")).toBeNull();    // Out of range minutes
    });
})

describe("groupCoursesByDay", () => {
    test("should group courses by days correctly", () => {
        const schedule = [
            { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
            { name: "Physics 101", days: ["Tuesday", "Thursday"], start_time: "10:30", end_time: "12:00" },
            { name: "Chemistry 101", days: ["Monday", "Friday"], start_time: "13:00", end_time: "14:30" },
        ];

        const result = groupCoursesByDay(schedule);

        expect(result).toEqual({
            Monday: [
                { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
                { name: "Chemistry 101", days: ["Monday", "Friday"], start_time: "13:00", end_time: "14:30" },
            ],
            Wednesday: [
                { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
            ],
            Tuesday: [
                { name: "Physics 101", days: ["Tuesday", "Thursday"], start_time: "10:30", end_time: "12:00" },
            ],
            Thursday: [
                { name: "Physics 101", days: ["Tuesday", "Thursday"], start_time: "10:30", end_time: "12:00" },
            ],
            Friday: [
                { name: "Chemistry 101", days: ["Monday", "Friday"], start_time: "13:00", end_time: "14:30" },
            ],
        });
    });

    test("should return an empty object for an empty schedule", () => {
        const result = groupCoursesByDay([]);
        expect(result).toEqual({});
    });

    test("should handle courses scheduled on the same day", () => {
        const schedule = [
            { name: "Math 101", days: ["Monday"], start_time: "09:00", end_time: "10:30" },
            { name: "Physics 101", days: ["Monday"], start_time: "10:30", end_time: "12:00" },
        ];

        const result = groupCoursesByDay(schedule);

        expect(result).toEqual({
            Monday: [
                { name: "Math 101", days: ["Monday"], start_time: "09:00", end_time: "10:30" },
                { name: "Physics 101", days: ["Monday"], start_time: "10:30", end_time: "12:00" },
            ],
        });
    });

    test("should return an empty object if no courses are scheduled on a day", () => {
        const schedule = [
            { name: "Math 101", days: ["Monday"], start_time: "09:00", end_time: "10:30" },
        ];

        const result = groupCoursesByDay(schedule);

        expect(result).toEqual({
            Monday: [
                { name: "Math 101", days: ["Monday"], start_time: "09:00", end_time: "10:30" },
            ],
        });
    });

    test("should group courses correctly when multiple days overlap", () => {
        const schedule = [
            { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
            { name: "Biology 101", days: ["Monday", "Friday"], start_time: "11:00", end_time: "12:30" },
            { name: "Chemistry 101", days: ["Tuesday", "Thursday"], start_time: "13:00", end_time: "14:30" },
        ];

        const result = groupCoursesByDay(schedule);

        expect(result).toEqual({
            Monday: [
                { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
                { name: "Biology 101", days: ["Monday", "Friday"], start_time: "11:00", end_time: "12:30" },
            ],
            Wednesday: [
                { name: "Math 101", days: ["Monday", "Wednesday"], start_time: "09:00", end_time: "10:30" },
            ],
            Tuesday: [
                { name: "Chemistry 101", days: ["Tuesday", "Thursday"], start_time: "13:00", end_time: "14:30" },
            ],
            Thursday: [
                { name: "Chemistry 101", days: ["Tuesday", "Thursday"], start_time: "13:00", end_time: "14:30" },
            ],
            Friday: [
                { name: "Biology 101", days: ["Monday", "Friday"], start_time: "11:00", end_time: "12:30" },
            ],
        });
    });
});


describe("checkLargeGaps", () => {
    test("should return 0 when there are no large gaps", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "10:30" },
            { days: ["Monday"], start_time: "11:00", end_time: "12:30" },
            { days: ["Tuesday"], start_time: "10:00", end_time: "11:30" },
            { days: ["Tuesday"], start_time: "12:00", end_time: "13:30" }
        ];
        expect(checkLargeGaps(schedule)).toBe(0);
    });

    test("should return -5 when there is one large gap over 180 minutes", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "10:30" },
            { days: ["Monday"], start_time: "15:00", end_time: "16:30" } // 4.5-hour gap
        ];
        expect(checkLargeGaps(schedule)).toBe(-5);
    });

    test("should return -10 when there are two large gaps over 180 minutes", () => {
        const schedule = [
            { days: ["Monday"], start_time: "08:00", end_time: "09:00" },
            { days: ["Monday"], start_time: "13:30", end_time: "14:30" }, // 4.5-hour gap
            { days: ["Monday"], start_time: "19:00", end_time: "20:00" }  // 4.5-hour gap
        ];
        expect(checkLargeGaps(schedule)).toBe(-10);
    });

    test("should return 0 when there's only one class per day", () => {
        const schedule = [
            { days: ["Monday"], start_time: "10:00", end_time: "11:30" },
            { days: ["Tuesday"], start_time: "12:00", end_time: "13:30" }
        ];
        expect(checkLargeGaps(schedule)).toBe(0);
    });

    test("should return 0 for an empty schedule", () => {
        expect(checkLargeGaps([])).toBe(0);
    });
});


describe("rankSchedule", () => {
    test("should return 100 for a well-optimized schedule", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "12:00" },
            { days: ["Tuesday"], start_time: "10:00", end_time: "13:00" },
            { days: ["Wednesday"], start_time: "11:00", end_time: "14:00" },
            { days: ["Thursday"], start_time: "12:00", end_time: "15:00" },
            { days: ["Friday"], start_time: "13:00", end_time: "16:00" },
        ];
        expect(rankSchedule(schedule)).toBe(100);
    });

    test("should apply penalty for long school days (>10 hours)", () => {
        const schedule = [
            { days: ["Monday"], start_time: "08:00", end_time: "19:00" }, // 11 hours
        ];
        expect(rankSchedule(schedule)).toBe(85); // 100 - 15 penalty
    });

    test("should apply penalty for short gaps between days", () => {
        const schedule = [
            { days: ["Monday"], start_time: "22:00", end_time: "23:30" },
            { days: ["Tuesday"], start_time: "07:00", end_time: "10:00" },
        ];
        expect(rankSchedule(schedule)).toBe(90); // 100 - 10 penalty
    });

    test("should apply penalty for large gaps between classes (-5) and also long duration on campus (-5)", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "10:00" }, // 1 hour
            { days: ["Monday"], start_time: "15:00", end_time: "16:00" }, // 1 hour
        ];
        expect(rankSchedule(schedule)).toBe(90); // 100 - 5 penalty
    });

    test("should handle schedules with missing days gracefully", () => {
        const schedule = [
            { days: ["Monday"], start_time: "09:00", end_time: "12:00" },
            { days: ["Wednesday"], start_time: "10:00", end_time: "13:00" },
            { days: ["Friday"], start_time: "11:00", end_time: "14:00" },
        ];
        expect(rankSchedule(schedule)).toBe(100);
    });
});







//npx jest server/tests/rankTest.test.js
