export type Course = {
  name: string
  color: string
}

export type Student = {
  name: string
  id: string
  avatar: string
  gpa: number
  major: string
  courses: Course[]
  credits: number
}

export type SortPreference = 'default' | 'name' | 'gpa'
