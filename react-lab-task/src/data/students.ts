import type { Student } from '../types'

export const initialStudents: Student[] = [
  {
    name: 'Amara Johnson',
    id: '2024101',
    avatar: '🧑🏽‍🎓',
    gpa: 3.92,
    major: 'Computer Science',
    courses: [
      { name: 'Data Structures', color: 'mint' },
      { name: 'Machine Learning', color: 'lavender' },
      { name: 'Web Development', color: 'peach' },
    ],
    credits: 88,
  },
  {
    name: 'Leo Martinez',
    id: '2024102',
    avatar: '👨🏻‍🎓',
    gpa: 3.67,
    major: 'Graphic Design',
    courses: [
      { name: 'Visual Design', color: 'peach' },
      { name: 'Typography', color: 'lavender' },
      { name: 'Design Systems', color: 'mint' },
    ],
    credits: 74,
  },
  {
    name: 'Priya Patel',
    id: '2024103',
    avatar: '👩🏾‍🎓',
    gpa: 3.84,
    major: 'Psychology',
    courses: [
      { name: 'Cognitive Science', color: 'lavender' },
      { name: 'Research Methods', color: 'mint' },
      { name: 'Social Behavior', color: 'peach' },
    ],
    credits: 96,
  },
  {
    name: 'Noah Williams',
    id: '2024104',
    avatar: '👨🏿‍🎓',
    gpa: 3.51,
    major: 'Environmental Science',
    courses: [
      { name: 'Climate Studies', color: 'mint' },
      { name: 'Ecology', color: 'peach' },
      { name: 'Field Research', color: 'lavender' },
    ],
    credits: 62,
  },
]
