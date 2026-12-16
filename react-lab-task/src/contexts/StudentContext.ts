import { createContext, useContext } from 'react'
import type { Student, SortPreference } from '../types'

export type StudentContextValue = {
  students: Student[]
  searchQuery: string
  sortPreference: SortPreference
  favoriteIds: Set<string>
  isLoading: boolean
  storageError: string | null
  setSearchQuery: (query: string) => void
  setSortPreference: (preference: SortPreference) => void
  toggleFavorite: (studentId: string) => void
  addStudent: (student: Student) => boolean
  removeStudent: (studentId: string) => void
}

export const StudentContext = createContext<StudentContextValue | null>(null)

export function useStudents() {
  const context = useContext(StudentContext)
  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider')
  }
  return context
}
