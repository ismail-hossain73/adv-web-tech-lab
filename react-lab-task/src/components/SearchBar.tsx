import { useStudents } from '../contexts/StudentContext'

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents()

  return (
    <label className="search-field">
      <span className="sr-only">Search students by name or major</span>
      <input
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search by name or major..."
      />
    </label>
  )
}

