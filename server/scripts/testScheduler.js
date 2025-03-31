const FairScheduler = require('../services/scheduler');
const { optimizeSchedules } = require('../services/capacityOptimizer');

// CHEM1001 and CHEM1002 use tutorial and labs

const programs = [
  {
    id: 'aerospace',
    name: 'Aerospace Engineering',
    requiredCourses: [
        {id:'MATH1004', term:1},
        {id:'ECOR1045', term:6},
         {id:'ECOR1047', term:6},
         {id:'ECOR1046', term:7},
         {id:'ECOR1048', term:7},
         {id:'ECOR1055', term:1},
        {id:'MATH1104', term:2},
        {id:'CHEM1101', term:2},
        {id:'PHYS1004', term:2},
        {id:'ECOR1041', term:8},
        {id:'ECOR1043', term:8},
        {id:'ECOR1042', term:9},
        {id:'ECOR1044', term:9},
   //    {id:'ECOR1056', term:2}
    ]
  },
  {
    id: 'software',
    name: 'Software Engineering',
    requiredCourses: [
        { id: 'MATH1004', term: 1 },
        { id: 'ECOR1045', term: 6 },
        { id: 'ECOR1047', term: 6},
        {id: 'ECOR1041', term:8},
        {id: 'ECOR1043', term:8},
        {id: 'ECOR1055', term:1},
        {id:'MATH1104', term:2},
        {id:'PHYS1004', term:2},
        {id:'ECOR1046', term:7},
        {id:'ECOR1048', term:7},
        {id:'ECOR1042', term:9},
        {id:'ECOR1044', term:9},
        // {id:'ECOR1056', term:2}
    ]
  }
//   {
//     id: 'architectural',
//     name: 'Architectural Conservation and Sustainability Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1101', 'ARCH1000', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
//   {
//     id: 'bioengineering',
//     name: 'Biomedical Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1001', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'CHEM1002', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
//   {
//     id: 'civil',
//     name: 'Civil Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1101', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1055', 'MATH1104', 'ERTH2404', 'PHYS1004', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1056']
//   },
//   {
//     id: 'communications',
//     name: 'Communications Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1101', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055','MATH1104', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
//   {
//     id: 'systems',
//     name: 'Computer Systems Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1101', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
//   {
//     id: 'electrical',
//     name: 'Electrical Engineering',
//     requiredCoures: ['MATH1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1055', 'MATH 1104', 'CHEM1101', 'PHYS1004', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1056']
//   },
//   {
//     id: 'environmental',
//     name: 'Environmental Engineering',
//     requiredCourses: ['MATH1004', 'CHEM1001', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055','MATH1104', 'CHEM1002', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR 1056']
//   },
//   {
//     id: 'mechanical',
//     name: 'Mechanical Engineering',
//     requiredCourses: ['MATH1004', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'CHEM1101', 'PHYS1004', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR 1056']
//   },
//   {
//     id: 'physics',
//     name: 'Engineering Physics',
//     requiredCoures: ['MATH1004', 'PHYS1001', 'CHEM1101', 'ECOR 1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'PHYS1002', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
//   {
//     id: 'sree',
//     name: 'Sustainable and Renewable Engineering',
//     requiredCourses: ['MATH1004', 'ECOR1041', 'ECOR1043', 'ECOR1042', 'ECOR1044', 'ECOR1055', 'MATH1104', 'PHYS1004', 'CHEM1101', 'ECOR1045', 'ECOR1047', 'ECOR1046', 'ECOR1048', 'ECOR1056']
//   },
  
];

const courses = {
  MATH1004: {
    code: 'MATH1004',
    sections: [
      {
        id: 'MATH1004A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['MATH1004AT'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004AT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '10:05',
          end: '11:25'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '16:35',
          end: '17:55'
        },
        linkedLabs: ['MATH1004BT'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004BT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '19:35',
          end: '20:25'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '14:35',
          end: '15:55'
        },
        linkedLabs: ['MATH1004CT'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004CT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '18:55'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['MATH1004DT'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004DT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '18:55'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004E',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '08:35',
          end: '09:55'
        },
        linkedLabs: ['MATH1004ET'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004ET',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '12:25'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004F',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '19:35',
          end: '20:55'
        },
        linkedLabs: ['MATH1004FT'],
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004FT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '21:05',
          end: '21:55'
        },
        term: 1,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004H',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['MATH1004HT'],
        term: 2,
        course: { code: 'MATH1004' }
      },
      {
        id: 'MATH1004HT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '15:25'
        },
        term: 2,
        course: { code: 'MATH1004' }
      },
    ]
  },
  ECOR1045: {
    code: 'ECOR1045',
    sections: [
      {
        id: 'ECOR1045A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1045A1','ECOR1045A2','ECOR1045A3','ECOR1045A4'],
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1045B1','ECOR1045B2','ECOR1045B3','ECOR1045B4'],
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045B1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045B2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045B3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045B4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1045C1','ECOR1045C2','ECOR1045C3','ECOR1045C4'],
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045C1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045C2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045C3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045C4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['ECOR1045D1','ECOR1045D2','ECOR1045D3','ECOR1045D4'],
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045D1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045D2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045D3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045D4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045E',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1045E1','ECOR1045E2','ECOR1045E3','ECOR1045E4'],
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045E1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045E2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045E3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045E4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045F',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1045F1','ECOR1045F2','ECOR1045F3','ECOR1045F4'],
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045F1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045F2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045F3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
      {
        id: 'ECOR1045F4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1045' }
      },
    ]
  },
  ECOR1047: {
    code: 'ECOR1047',
    sections: [
      {
        id: 'ECOR1047A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '16:35',
          end: '17:55'
        },
        linkedLabs: ['ECOR1047A1A','ECOR1047A1B','ECOR1047A2A','ECOR1047A2B','ECOR1047A3A','ECOR1047A3B','ECOR1047A4A','ECOR1047A4B','ECOR1047A5A','ECOR1047A5B','ECOR1047A6A','ECOR1047A6B'],
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047A6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:35',
          end: '20:55'
        },
        linkedLabs: ['ECOR1047B1A','ECOR1047B1B','ECOR1047B2A','ECOR1047B2B','ECOR1047B3A','ECOR1047B3B','ECOR1047B4A','ECOR1047B4B','ECOR1047B5A','ECOR1047B5B','ECOR1047B6A','ECOR1047B6B'],
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047B6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '16:05',
          end: '17:25'
        },
        linkedLabs: ['ECOR1047C1A','ECOR1047C1B','ECOR1047C2A','ECOR1047C2B','ECOR1047C3A','ECOR1047C3B','ECOR1047C4A','ECOR1047C4B','ECOR1047C5A','ECOR1047C5B','ECOR1047C6A','ECOR1047C6B'],
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047C6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1047D1A','ECOR1047D1B','ECOR1047D2A','ECOR1047D2B','ECOR1047D3A','ECOR1047D3B','ECOR1047D4A','ECOR1047D4B','ECOR1047D5A','ECOR1047D5B','ECOR1047D6A','ECOR1047D6B'],
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '17:35',
          end: '20:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '17:35',
          end: '20:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
      {
        id: 'ECOR1047D6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1047' }
      },
    ]
  },
  ECOR1046: {
    code: 'ECOR1046',
    sections: [
      {
        id: 'ECOR1046A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '09:05',
          end: '10:25'
        },
        linkedLabs: ['ECOR1046A1A','ECOR1046A1B','ECOR1046A2A','ECOR1046A2B','ECOR1046A3A','ECOR1046A3B','ECOR1046A4A','ECOR1046A4B'],
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046A4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1046B1A','ECOR1046B1B','ECOR1046B2A','ECOR1046B2B','ECOR1046B3A','ECOR1046B3B','ECOR1046B4A','ECOR1046B4B'],
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046B4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1046C1A','ECOR1046C1B','ECOR1046C2A','ECOR1046C2B','ECOR1046C3A','ECOR1046C3B','ECOR1046C4A','ECOR1046C4B'],
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046C4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['ECOR1046D1A','ECOR1046D1B','ECOR1046D2A','ECOR1046D2B','ECOR1046D3A','ECOR1046D3B','ECOR1046D4A','ECOR1046D4B'],
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046D4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1046E1A','ECOR1046E1B','ECOR1046E2A','ECOR1046E2B','ECOR1046E3A','ECOR1046E3B','ECOR1046E4A','ECOR1046E4B'],
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046E4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1046F1A','ECOR1046F1B','ECOR1046F2A','ECOR1046F2B','ECOR1046F3A','ECOR1046F3B','ECOR1046F4A','ECOR1046F4B'],
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
      {
        id: 'ECOR1046F4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1046' }
      },
    ]
  },
  ECOR1048: {
    code: 'ECOR1048',
    sections: [
      {
        id: 'ECOR1048A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '16:35',
          end: '17:55'
        },
        linkedLabs: ['ECOR1048A1','ECOR1048A2','ECOR1048A3','ECOR1048A4','ECOR1048A5','ECOR1048A6'],
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048A6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:35',
          end: '17:25'
        },
        linkedLabs: ['ECOR1048B1','ECOR1048B2','ECOR1048B3','ECOR1048B4','ECOR1048B5','ECOR1048B6'],
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '8:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048B6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '16:05',
          end: '17:25'
        },
        linkedLabs: ['ECOR1048C1','ECOR1048C2','ECOR1048C3','ECOR1048C4','ECOR1048C5','ECOR1048C6'],
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048C6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1048D1','ECOR1048D2','ECOR1048D3','ECOR1048D4','ECOR1048D5','ECOR1048D6'],
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '17:35',
          end: '20:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      },
      {
        id: 'ECOR1048D6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1048' }
      }
    ]
  },
  ECOR1055: {
    code: 'ECOR1055',
    sections: [
      {
        id: 'ECOR1055A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '09:55'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '09:55'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '16:05',
          end: '17:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '09:55'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055E',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '09:55'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055G',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '10:05',
          end: '11:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055H',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '16:05',
          end: '17:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055I',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '10:05',
          end: '11:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055J',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '19:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055K',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:05',
          end: '14:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
      {
        id: 'ECOR1055L',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:05',
          end: '14:25'
        },
        term: 1,
        course: { code: 'ECOR1055' }
      },
    ]
  },
  MATH1104: {
    code: 'MATH1104',
    sections: [
      {
        id: 'MATH1104A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['MATH1104AT'],
        term: 1,
        course: { code: 'MATH1104' }
      },
        {
          id: 'MATH1104AT',
          type: 'lab',
          capacity: 50,
          time: {
            days: ['Tue'],
            start: '11:35',
            end: '12:25'
          },
          term: 1,
          course: { code: 'MATH1104' }
        },
      {
        id: 'MATH1104B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '08:35',
          end: '09:55'
        },
        linkedLabs: ['MATH1104BT'],
        term: 1,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104BT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '16:35',
          end: '17:25'
        },
        term: 1,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '14:35',
          end: '15:55'
        },
        linkedLabs: ['MATH1104CT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104CT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '17:35',
          end: '18:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '14:35',
          end: '15:55'
        },
        linkedLabs: ['MATH1104DT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104DT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '17:35',
          end: '18:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104E',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '14:35',
          end: '15:55'
        },
        linkedLabs: ['MATH1104ET'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104ET',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '16:35',
          end: '17:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104F',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['MATH1104FT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104FT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:35',
          end: '14:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104G',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '18:05',
          end: '19:25'
        },
        linkedLabs: ['MATH1104GT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104GT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '19:35',
          end: '20:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104H',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '19:35',
          end: '20:55'
        },
        linkedLabs: ['MATH1104HT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104HT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '21:05',
          end: '21:55'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104I',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '18:05',
          end: '19:25'
        },
        linkedLabs: ['MATH1104IT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104IT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '21:05',
          end: '21:55'
        },
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104J',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['MATH1104JT'],
        term: 2,
        course: { code: 'MATH1104' }
      },
      {
        id: 'MATH1104JT',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '10:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'MATH1104' }
      }
    ]
  },
  CHEM1101: {
    code: 'CHEM1101',
    sections: [
      {
        id: 'CHEM1101A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['CHEM1101L1','CHEM1101L2','CHEM1101L3','CHEM1101L4',],
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['CHEM1101L1','CHEM1101L2','CHEM1101L3','CHEM1101L4',],
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '10:05',
          end: '11:25'
        },
        linkedLabs: ['CHEM1101L1','CHEM1101L2','CHEM1101L3','CHEM1101L4',],
        term: 2,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['CHEM1101L1','CHEM1101L2','CHEM1101L3','CHEM1101L4',],
        term: 2,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L1',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L1',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L2',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '13:35',
          end: '16:25'
        },
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L2',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '13:35',
          end: '16:25'
        },
        term: 2,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L3',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L3',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L4',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '13:35',
          end: '16:25'
        },
        term: 1,
        course: { code: 'CHEM1101' }
      },
      {
        id: 'CHEM1101L4',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '13:35',
          end: '16:25'
        },
        term: 2,
        course: { code: 'CHEM1101' }
      }
    ]
  },
  CHEM1001: {
    code: 'CHEM1001',
    sections: [
      {
        id: 'CHEM1001A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:05',
          end: '12:55'
        },
        linkedLabs: ['CHEM1001A1','CHEM1001A2','CHEM1001A3','CHEM1001A4','CHEM1001A5','CHEM1001A6','CHEM1001A7'],
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:35',
          end: '16:25'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '13:35',
          end: '16:25'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      },
      {
        id: 'CHEM1001A7',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:35',
          end: '16:25'
        },
        term: 1,
        course: { code: 'CHEM1001' }
      }
    ]
  },
  CHEM1002: {
    code: 'CHEM1002',
    sections: [
      {
        id: 'CHEM1002A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['CHEM1002A1','CHEM1002A2','CHEM1002A3','CHEM1002A4','CHEM1002A5','CHEM1002A6','CHEM1002A7'],
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:35',
          end: '16:25'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '13:35',
          end: '16:25'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      },
      {
        id: 'CHEM1002A7',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:35',
          end: '16:25'
        },
        term: 2,
        course: { code: 'CHEM1002' }
      }
    ]
  },
  PHYS1001: {
    code: 'PHYS1001',
    sections: [
      {
        id: 'PHYS1001A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '08:35',
          end: '09:55'
        },
        linkedLabs: ['PHYS1001A1','PHYS1001A2','PHYS1001A3','PHYS1001A4'],
        term: 1,
        course: { code: 'PHYS1001' }
      },
      {
        id: 'PHYS1001A1',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:05',
          end: '15:55'
        },
        term: 1,
        course: { code: 'PHYS1001' }
      },
      {
        id: 'PHYS1001A2',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:05',
          end: '15:55'
        },
        term: 1,
        course: { code: 'PHYS1001' }
      },
      {
        id: 'PHYS1001A3',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '13:05',
          end: '15:55'
        },
        term: 1,
        course: { code: 'PHYS1001' }
      },
      {
        id: 'PHYS1001A4',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '13:05',
          end: '15:55'
        },
        term: 1,
        course: { code: 'PHYS1001' }
      },
    ]
  },
  PHYS1002: {
    code: 'PHYS1002',
    sections: [
      {
        id: 'PHYS1002A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '08:35',
          end: '09:55'
        },
        linkedLabs: ['PHYS1002A1','PHYS1002A2','PHYS1002A3'],
        term: 2,
        course: { code: 'PHYS1002' }
      },
      {
        id: 'PHYS1002A1',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '13:05',
          end: '15:25'
        },
        term: 2,
        course: { code: 'PHYS1002' }
      },
      {
        id: 'PHYS1002A2',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1002' }
      },
      {
        id: 'PHYS1002A3',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1002' }
      }
    ]
  },
  PHYS1004: {
    code: 'PHYS1004',
    sections: [
      {
        id: 'PHYS1004A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['PHYS1004L1A','PHYS1004L2A','PHYS1004L3A','PHYS1004L4A','PHYS1004L5A','PHYS1004L6A','PHYS1004L7A','PHYS1004L8A'],
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon', 'Wed'],
          start: '19:35',
          end: '20:55'
        },
        linkedLabs: ['PHYS1004L1B','PHYS1004L2B','PHYS1004L3B','PHYS1004L4B','PHYS1004L5B','PHYS1004L6B','PHYS1004L7B','PHYS1004L8B'],
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L2A',
        type: 'lab',
        capacity: 50,
        time: {
            days: ['Mon'],
            start: '13:05',
            end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L2B',
        type: 'lab',
        capacity: 50,
        time: {
            days: ['Mon'],
            start: '13:05',
            end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L7A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L7B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L8A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
      {
        id: 'PHYS1004L8B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '13:05',
          end: '15:55'
        },
        term: 2,
        course: { code: 'PHYS1004' }
      },
    ]
  },
  ECOR1041: {
    code: 'ECOR1041',
    sections: [
      {
        id: 'ECOR1041A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1041A1','ECOR1041A2','ECOR1041A3','ECOR1041A4','ECOR1041A5','ECOR1041A6'],
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '11:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041A6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1041B1','ECOR1041B2','ECOR1041B3','ECOR1041B4','ECOR1041B5'],
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041B5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '1:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1041C1','ECOR1041C2','ECOR1041C3','ECOR1041C4','ECOR1041C5','ECOR1041C6'],
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041C6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1041D1','ECOR1041D2','ECOR1041D3','ECOR1041D4','ECOR1041D5','ECOR1041D6'],
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      },
      {
        id: 'ECOR1041D6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1041' }
      }
    ]
  },
  ECOR1043: {
    code: 'ECOR1043',
    sections: [
      {
        id: 'ECOR1043A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1043A1','ECOR1043A2','ECOR1043A3','ECOR1043A4','ECOR1043A5','ECOR1043A6'],
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '11:35',
          end: '14:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043A6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:35',
          end: '17:55'
        },
        linkedLabs: ['ECOR1043B1','ECOR1043B2','ECOR1043B3','ECOR1043B4','ECOR1043B5','ECOR1043B6'],
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043B6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 6,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:05',
          end: '17:25'
        },
        linkedLabs: ['ECOR1043C1','ECOR1043C2','ECOR1043C3','ECOR1043C4','ECOR1043C5','ECOR1043C6'],
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thur'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043C6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue','Thu'],
          start: '08:35',
          end: '11:25'
        },
        linkedLabs: ['ECOR1043D1','ECOR1043D2','ECOR1043D3','ECOR1043D4','ECOR1043D5','ECOR1043D6'],
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      },
      {
        id: 'ECOR1043D6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 8,
        course: { code: 'ECOR1043' }
      }
    ]
  },
  ECOR1042: {
    code: 'ECOR1042',
    sections: [
      {
        id: 'ECOR1042A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1042A1A','ECOR1042A1B','ECOR1042A2A','ECOR1042A2B','ECOR1042A3A','ECOR1042A3B','ECOR1042A4A','ECOR1042A4B','ECOR1042A5A','ECOR1042A5B','ECOR1042A6A','ECOR1042A6B'],
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042A6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1042B1A','ECOR1042B1B','ECOR1042B2A','ECOR1042B2B','ECOR1042B3A','ECOR1042B3B','ECOR1042B4A','ECOR1042B4B','ECOR1042B5A','ECOR1042B5B'],
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042B5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1042C1A','ECOR1042C1B','ECOR1042C2A','ECOR1042C2B','ECOR1042C3A','ECOR1042C3B','ECOR1042C4A','ECOR1042C4B','ECOR1042C5A','ECOR1042C5B','ECOR1042C6A', 'ECOR1042C6B'],
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042C6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '13:05',
          end: '14:25'
        },
        linkedLabs: ['ECOR1042D1A','ECOR1042D1B','ECOR1042D2A','ECOR1042D2B','ECOR1042D3A','ECOR1042D3B','ECOR1042D4A','ECOR1042D4B','ECOR1042D5A','ECOR1042D5B','ECOR1042D6A', 'ECOR1042D6B'],
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
      {
        id: 'ECOR1042D6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1042' }
      },
    ]
  },
  ECOR1044: {
    code: 'ECOR1044',
    sections: [
      {
        id: 'ECOR1044A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '11:35',
          end: '12:55'
        },
        linkedLabs: ['ECOR1044A1A','ECOR1044A1B','ECOR1044A2A','ECOR1044A2B','ECOR1044A3A','ECOR1044A3B','ECOR1044A4A','ECOR1044A4B','ECOR1044A5A','ECOR1044A5B','ECOR1044A6A', 'ECOR1044A6B'],
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '11:35',
          end: '14:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044A6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:35',
          end: '17:55'
        },
        linkedLabs: ['ECOR1044B1A','ECOR1044B1B','ECOR1044B2A','ECOR1044B2B','ECOR1044B3A','ECOR1044B3B','ECOR1044B4A','ECOR1044B4B','ECOR1044B5A','ECOR1044B5B','ECOR1044B6A', 'ECOR1044B6B'],
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thur'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thur'],
          start: '18:05',
          end: '20:55'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044B6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '08:35',
          end: '11:25'
        },
        term: 7,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Wed', 'Fri'],
          start: '16:05',
          end: '17:25'
        },
        linkedLabs: ['ECOR1044C1A','ECOR1044C1B','ECOR1044C2A','ECOR1044C2B','ECOR1044C3A','ECOR1044C3B','ECOR1044C4A','ECOR1044C4B','ECOR1044C5A','ECOR1044C5B','ECOR1044C6A', 'ECOR1044C6B'],
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thur'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thur'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044C6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Tue', 'Thu'],
          start: '08:35',
          end: '09:55'
        },
        linkedLabs: ['ECOR1044D1A','ECOR1044D1B','ECOR1044D2A','ECOR1044D2B','ECOR1044D3A','ECOR1044D3B','ECOR1044D4A','ECOR1044D4B','ECOR1044D5A','ECOR1044D5B','ECOR1044D6A', 'ECOR1044D6B'],
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D1A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:05'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D1B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '18:05',
          end: '20:05'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D2A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:05'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D2B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '18:05',
          end: '20:05'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D3A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D3B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Wed'],
          start: '14:35',
          end: '17:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D4A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D4B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '11:35',
          end: '14:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D5A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D5B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '08:35',
          end: '11:25'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D6A',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
      {
        id: 'ECOR1044D6B',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '18:05',
          end: '20:55'
        },
        term: 9,
        course: { code: 'ECOR1044' }
      },
    ]
  },
//   ECOR1056: {
//     code: 'ECOR1056',
//     sections: [
//       {
//         id: 'ECOR1056A',
//         type: 'lecture',
//         capacity: 50,
//         time: {
//           days: [],
//           start: '00:00',
//           end: '00:00'
//         },
//         term: 2,
//         course: { code: 'ECOR1056' }
//       },
//       {
//         id: 'ECOR1056B',
//         type: 'lecture',
//         capacity: 50,
//         time: {
//           days: [],
//           start: '00:00',
//           end: '00:00'
//         },
//         term: 2,
//         course: { code: 'ECOR1056' }
//       },
//       {
//         id: 'ECOR1056C',
//         type: 'lecture',
//         capacity: 50,
//         time: {
//           days: [],
//           start: '00:00',
//           end: '00:00'
//         },
//         term: 2,
//         course: { code: 'ECOR1056' }
//       },
//       {
//         id: 'ECOR1056D',
//         type: 'lecture',
//         capacity: 50,
//         time: {
//           days: [],
//           start: '00:00',
//           end: '00:00'
//         },
//         term: 2,
//         course: { code: 'ECOR1056' }
//       }
//     ]
//   },
  ERTH2404: {
    code: 'ERTH2404',
    sections: [
      {
        id: 'ERTH2404A',
        type: 'lecture',
        capacity: 50,
        time: {
          days: ['Mon'],
          start: '14:35',
          end: '17:25'
        },
        linkedLabs: ['ERTH2404L1', 'ERTH2404L2', 'ERTH2404L3', 'ERTH2404L4', 'ERTH2404L5', 'ERTH2404L6'],
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L1',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '18:05',
          end: '20:55'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L2',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '08:35',
          end: '11:25'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L3',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '14:35',
          end: '17:25'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L4',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Thu'],
          start: '18:05',
          end: '20:55'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L5',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Tue'],
          start: '14:35',
          end: '17:25'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      },
      {
        id: 'ERTH2404L6',
        type: 'lab',
        capacity: 50,
        time: {
          days: ['Fri'],
          start: '11:35',
          end: '14:25'
        },
        term: 2,
        course: { code: 'ERTH2404' }
      }
    ]
  },
};


const seasons = ['fall', 'winter'];
const allResults = {};

for(const season of seasons){
    const scheduler = new FairScheduler(programs, courses, season);
    allResults[season] = scheduler.generateSchedules();
}

const scheduleSets = {};
for(const season of seasons){
    const seasonSchedules = Object.fromEntries(allResults[season]);
    for(const [program, schedulesObj] of Object.entries(seasonSchedules)){
        if(!scheduleSets[program]){
            scheduleSets[program] = {};
        }
        scheduleSets[program][season] = schedulesObj[season]
    }
}

console.log('=== Raw Scheduling Results ===');
for(const [program, progScheds] of Object.entries(scheduleSets)){
    console.log(`\nProgram: ${program}`);
    for(const [season, schedules] of Object.entries(progScheds)){
        console.log(`   ${season} schedules: ${schedules.length} complete schedules found.`);
    }
}

const { assignment, remainingCapacities, summary } = optimizeSchedules(scheduleSets, courses);

console.log('\n=== Optimized Schedule Assignment Summary ===');
for(const key in summary){
  const [program, season] = key.split("|");
  const totalSchedules = summary[key].totalCopies;
  const numVariants = Object.keys(summary[key].variants).length;
  console.log(`${program} (${season}): ${totalSchedules} schedules used, ${numVariants} variants used.`);

  const topVariants = Object.entries(summary[key].variants)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 5);

    console.log(` Top five most used schedules for ${season}:`);
    for(const[variant, count] of topVariants){
      console.log(` Variant [${variant}]: ${count} times.`);
    }
}