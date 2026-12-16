import PropTypes from 'prop-types'

type CourseTagProps = {
  courseName: string
  color: string
}

export function CourseTag({ courseName, color }: CourseTagProps) {
  return <span className={`course-tag tag-${color}`}>{courseName}</span>
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
}
