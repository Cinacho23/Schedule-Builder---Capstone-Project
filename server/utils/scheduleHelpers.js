const { checkConflict } = require('./scheduleConflict');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Helper to build a proper object for conflict checking.
function formatForConflictCheck(section) {
  return {
    code: section.course?.code || 'unknown',
    days: section.time.days,
    start_time: section.time.start,
    end_time: section.time.end,
    term: section.term
  };
}

function hasConflicts(sections) {
  let conflictFound = false;
  for (let i = 0; i < sections.length; i++) {
    for (let j = i + 1; j < sections.length; j++) {
      const a = formatForConflictCheck(sections[i]);
      const b = formatForConflictCheck(sections[j]);
      if (checkConflict(a, b) === 0) {
        // console.log(`Conflict: ${sections[i].id} <-> ${sections[j].id}`);
        // console.log(`   ${sections[i].id}: ${a.days.join(',')} ${a.start_time}-${a.end_time} (term ${a.term})`);
        // console.log(`   ${sections[j].id}: ${b.days.join(',')} ${b.start_time}-${b.end_time} (term ${b.term})`);
        conflictFound = true;
      }
    }
  }
  return conflictFound;
}

module.exports = { shuffle, hasConflicts };