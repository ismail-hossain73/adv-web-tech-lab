import PropTypes from 'prop-types'
import { useStudents } from '../contexts/StudentContext'
import type { Student } from '../types'
import { CourseTag } from './CourseTag'
import { StatBadge } from './StatBadge'

type StudentCardProps = {
  student: Student
}

export function StudentCard({ student }: StudentCardProps) {
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents()
  const isFavorite = favoriteIds.has(student.id)
  const isImage = /^(https?:|data:|\/)/.test(student.avatar)
  const initials = student.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <article className="student-card">
      <div className="card-topline">
        <span className="student-id">ID / {student.id}</span>
        <button
          className={isFavorite ? 'favorite-button is-favorite' : 'favorite-button'}
          type="button"
          onClick={() => toggleFavorite(student.id)}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${student.name} ${isFavorite ? 'from' : 'to'} favorites`}
          aria-pressed={isFavorite}
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="student-profile">
        <div className="student-avatar" aria-hidden="true">
          {isImage ? (
            <img src={student.avatar} alt="" />
          ) : student.avatar ? (
            <span>{student.avatar}</span>
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="student-identity">
          <h3>{student.name}</h3>
          <p>{student.major}</p>
        </div>
      </div>

      <div className="card-stats">
        <StatBadge label="GPA" value={student.gpa.toFixed(2)} />
        <StatBadge label="Credits" value={student.credits} />
      </div>

      <div className="course-list" aria-label="Enrolled courses">
        {student.courses.map((course) => (
          <CourseTag
            key={`${student.id}-${course.name}`}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>

      <button
        className="remove-student"
        type="button"
        onClick={() => removeStudent(student.id)}
        aria-label={`Remove ${student.name}`}
      >
        Remove student <span aria-hidden="true">↗</span>
      </button>
    </article>
  )
}

StudentCard.propTypes = {
  student: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        color: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
    credits: PropTypes.number.isRequired,
  }).isRequired,
}
