const { checkConflict } = require('../utils/scheduleConflict.js')

describe('Conflict Checker', () => {
    const validCourse = {
        code: "MATH1004A",
        days: ["Monday"],
        start_time: "10:05",
        end_time: "11:35"
    }

    test('Detects time overlap', () => {
        const conflicting = {
            ...validCourse,
            start_time: "10:35",
            end_time: "11:35"
        }
        expect(checkConflict(validCourse, conflicting)).toBe(0)
    })

    test('No conflict on different days', () => {
        const differentDay = {
            ...validCourse,
            days: ["Tuesday"]
        }
        expect(checkConflict(validCourse, differentDay)).toBe(1)
    })

    test('Invalid course format', () => {
        const invalidCourse = { code: "BAD "};
        expect(checkConflict(validCourse, invalidCourse)).toBe(-1)
    })
})