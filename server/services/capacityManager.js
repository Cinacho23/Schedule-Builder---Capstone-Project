class CapacityManager {
    constructor(courses) {
      this.original = JSON.parse(JSON.stringify(courses));
      this.current = JSON.parse(JSON.stringify(courses));
      this.reservations = new Map();
    }
  
    findSection(sectionId) {
      for (const course of Object.values(this.current)) {
        const section = course.sections.find(s => s.id === sectionId);
        if (section) return { course: course.code, section };
      }
      return null;
    }
  
    reserve(sectionId) {
      const found = this.findSection(sectionId);
      if (!found || found.section.capacity < 1) return false;
      found.section.capacity--;
      this.reservations.set(sectionId, (this.reservations.get(sectionId) || 0) + 1);
      return true;
    }
  
    release(sectionId) {
      const found = this.findSection(sectionId);
      if (!found) return;
      found.section.capacity++;
      if (this.reservations.has(sectionId)) {
        const count = this.reservations.get(sectionId);
        if (count > 1) this.reservations.set(sectionId, count - 1);
        else this.reservations.delete(sectionId);
      }
    }
  
    reset() {
      this.current = JSON.parse(JSON.stringify(this.original));
      this.reservations.clear();
    }

    clone(){
        const cloned = Object.create(CapacityManager.prototype);
        cloned.original = JSON.parse(JSON.stringify(this.original));
        cloned.current = JSON.parse(JSON.stringify(this.current));
        cloned.reservations = new Map(this.reservations);
        return cloned;
    }
  }
  
  module.exports = CapacityManager;
  