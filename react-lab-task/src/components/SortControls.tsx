import { useStudents } from '../contexts/StudentContext'
import type { SortPreference } from '../types'

const sortOptions: { value: SortPreference; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'gpa', label: 'Top GPA' },
]

export function SortControls() {
  const { sortPreference, setSortPreference } = useStudents()

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-label">Sort by</span>
      {sortOptions.map((option) => (
        <button
          className={sortPreference === option.value ? 'sort-option active' : 'sort-option'}
          type="button"
          key={option.value}
          onClick={() => setSortPreference(option.value)}
          aria-pressed={sortPreference === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

