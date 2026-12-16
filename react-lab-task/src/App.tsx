import { useEffect, useMemo } from 'react'
import { AddStudentForm } from './components/AddStudentForm'
import { DashboardHeader } from './components/DashboardHeader'
import { SearchBar } from './components/SearchBar'
import { SortControls } from './components/SortControls'
import { StudentCard } from './components/StudentCard'
import { useStudents } from './contexts/StudentContext'
import './App.css'

function App() {
  const { students, searchQuery, sortPreference, isLoading, storageError } =
    useStudents()

  const visibleStudents = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase()
    const filtered = students.filter(
      (student) =>
        student.name.toLocaleLowerCase().includes(query) ||
        student.major.toLocaleLowerCase().includes(query),
    )

    if (sortPreference === 'name') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    }

    if (sortPreference === 'gpa') {
      return [...filtered].sort((a, b) => b.gpa - a.gpa)
    }

    return filtered
  }, [searchQuery, sortPreference, students])

  useEffect(() => {
    const count = visibleStudents.length
    document.title = `Dashboard — ${count} ${count === 1 ? 'Student' : 'Students'}`
  }, [searchQuery, visibleStudents.length])

  return (
    <div className="dashboard">
      <DashboardHeader />

      <main className="dashboard-main">
        <section className="page-intro" id="overview">
          <h1>Student Dashboard</h1>
          <p>Manage student records, courses, and favorites.</p>
        </section>

        <section className="students-section" id="students">
          <div className="section-heading">
            <h2>Students</h2>
            <span>{visibleStudents.length} shown</span>
          </div>

          <div className="directory-toolbar">
            <SearchBar />
            <SortControls />
          </div>

          {storageError && (
            <p className="inline-notice error-notice" role="alert">
              {storageError}
            </p>
          )}

          {isLoading ? (
            <div className="loading-state" role="status" aria-live="polite">
              <span className="loading-spinner" />
              <span>Gathering your student community...</span>
            </div>
          ) : visibleStudents.length > 0 ? (
            <div className="student-grid">
              {visibleStudents.map((student) => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No students found</h3>
              <p>Try another search, or add a new student below.</p>
            </div>
          )}
        </section>

        <AddStudentForm />
      </main>

      <footer className="dashboard-footer">
        <span>Student Dashboard</span>
        <span>React Labs 01–03</span>
      </footer>
    </div>
  )
}

export default App
