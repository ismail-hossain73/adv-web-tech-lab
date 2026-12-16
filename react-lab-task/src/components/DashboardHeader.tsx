import { useStudents } from '../contexts/StudentContext'
import { useTheme } from '../contexts/ThemeContext'
import { StatBadge } from './StatBadge'

export function DashboardHeader() {
  const { students, favoriteIds } = useStudents()
  const { theme, toggleTheme } = useTheme()
  const averageGpa =
    students.length === 0
      ? '—'
      : (
          students.reduce((total, student) => total + student.gpa, 0) /
          students.length
        ).toFixed(2)

  return (
    <header className="dashboard-header">
      <a className="brand" href="#overview">Student Dashboard</a>

      <nav className="main-nav" aria-label="Main navigation">
        <a href="#students">Students</a>
        <a href="#add-student">Add student</a>
      </nav>

      <div className="header-actions">
        <div className="header-stats" aria-label="Dashboard summary">
          <StatBadge label="Students" value={students.length} />
          <StatBadge label="Avg. GPA" value={averageGpa} />
        </div>
        <span className="favorite-count" aria-label={`${favoriteIds.size} favorites`}>
          <span aria-hidden="true">♥</span> {favoriteIds.size}
        </span>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
        </button>
      </div>
    </header>
  )
}

