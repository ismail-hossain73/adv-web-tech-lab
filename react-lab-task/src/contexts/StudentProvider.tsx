import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { initialStudents } from '../data/students'
import { StudentContext } from './StudentContext'
import type { StudentContextValue } from './StudentContext'
import type { Student } from '../types'

const STORAGE_KEY = 'student-dashboard-students'

type StoredStudents = {
  students: Student[]
  hasStoredStudents: boolean
  error: string | null
}

function isStudent(value: unknown): value is Student {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('name' in value) ||
    !('id' in value) ||
    !('avatar' in value) ||
    !('gpa' in value) ||
    !('major' in value) ||
    !('courses' in value) ||
    !('credits' in value)
  ) {
    return false
  }

  return (
    typeof value.name === 'string' &&
    typeof value.id === 'string' &&
    typeof value.avatar === 'string' &&
    typeof value.gpa === 'number' &&
    Number.isFinite(value.gpa) &&
    value.gpa >= 0 &&
    value.gpa <= 4 &&
    typeof value.major === 'string' &&
    Array.isArray(value.courses) &&
    value.courses.every(
      (course: unknown) =>
        typeof course === 'object' &&
        course !== null &&
        'name' in course &&
        typeof course.name === 'string' &&
        'color' in course &&
        typeof course.color === 'string',
    ) &&
    typeof value.credits === 'number' &&
    Number.isFinite(value.credits)
  )
}

function readStoredStudents(): StoredStudents {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY)
    if (savedStudents === null) {
      return { students: [], hasStoredStudents: false, error: null }
    }

    const parsed: unknown = JSON.parse(savedStudents)
    if (!Array.isArray(parsed)) {
      throw new Error('Saved student data has an invalid format.')
    }

    const students = parsed.filter(isStudent)
    if (students.length !== parsed.length) {
      throw new Error('Saved student data has an invalid format.')
    }

    return { students, hasStoredStudents: true, error: null }
  } catch (error) {
    console.error('Unable to load saved students from localStorage.', error)
    return {
      students: [],
      hasStoredStudents: false,
      error: 'Saved student data could not be loaded. A fresh list will be used.',
    }
  }
}

type StudentProviderProps = {
  children: ReactNode
}

export function StudentProvider({ children }: StudentProviderProps) {
  const [storedStudents] = useState(readStoredStudents)
  const [students, setStudents] = useState(storedStudents.students)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortPreference, setSortPreference] =
    useState<StudentContextValue['sortPreference']>('default')
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set())
  const [isLoading, setIsLoading] = useState(!storedStudents.hasStoredStudents)

  useEffect(() => {
    if (storedStudents.hasStoredStudents) {
      return
    }

    const timer = window.setTimeout(() => {
      setStudents(initialStudents)
      setIsLoading(false)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [storedStudents.hasStoredStudents])

  useEffect(() => {
    if (isLoading) {
      return
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    } catch (error) {
      console.error('Unable to save students to localStorage.', error)
    }
  }, [isLoading, students])

  const toggleFavorite = useCallback((studentId: string) => {
    setFavoriteIds((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites)
      if (nextFavorites.has(studentId)) {
        nextFavorites.delete(studentId)
      } else {
        nextFavorites.add(studentId)
      }
      return nextFavorites
    })
  }, [])

  const addStudent = useCallback(
    (student: Student) => {
      if (students.some((existingStudent) => existingStudent.id === student.id)) {
        return false
      }
      setStudents((currentStudents) => [...currentStudents, student])
      return true
    },
    [students],
  )

  const removeStudent = useCallback((studentId: string) => {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    )
    setFavoriteIds((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites)
      nextFavorites.delete(studentId)
      return nextFavorites
    })
  }, [])

  const value = useMemo<StudentContextValue>(
    () => ({
      students,
      searchQuery,
      sortPreference,
      favoriteIds,
      isLoading,
      storageError: storedStudents.error,
      setSearchQuery,
      setSortPreference,
      toggleFavorite,
      addStudent,
      removeStudent,
    }),
    [
      addStudent,
      favoriteIds,
      isLoading,
      removeStudent,
      searchQuery,
      sortPreference,
      students,
      toggleFavorite,
      storedStudents.error,
    ],
  )

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  )
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
