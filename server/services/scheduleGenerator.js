const { checkConflict } = require('../utils/scheduleConflict')

// Shuffle programs to make it random

// entry point for generating schedules
function generateBlockSchedules(program) {
    // initialize the capacities

    // for each course in program{
        // select a lecture (that has space)
            // select appropriate lab
            // conflict check
    
}

function generateAllSchedules(){
    // for  p in program{
   //     for b in  block {
   //     
   // [p1b1, p2b1, p3b1, p1b2, p2b2, p3b2]
   // generateBlockSchedules(p1b1)
   // generateBlockSchedules(p2b1)
    // ...
}

// build the valid schedules for a program recursively (backtracking)

// generate all the valid lecture/lab combos

// check if a new combo can be added to the current schedule without conflicts

// if core course can't be added, backtrack to previous schedule with that course and modify. 