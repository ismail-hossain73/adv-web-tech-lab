import PropTypes from 'prop-types'

type StatBadgeProps = {
  label: string
  value: string | number
  detail?: string
}

export function StatBadge({ label, value, detail }: StatBadgeProps) {
  return (
    <div className="stat-badge">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      {detail && <span className="stat-detail">{detail}</span>}
    </div>
  )
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  detail: PropTypes.string,
}
