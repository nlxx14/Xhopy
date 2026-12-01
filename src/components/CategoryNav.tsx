import type { Category } from '../types'

interface CategoryNavProps {
  categories: Category[]
  activeId: string | null
  onSelect: (id: string | null) => void
}

export function CategoryNav({ categories, activeId, onSelect }: CategoryNavProps) {
  if (categories.length === 0) return null

  return (
    <nav className="container category-nav" aria-label="Categories">
      <button
        type="button"
        className="chip"
        aria-pressed={activeId === null}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className="chip"
          aria-pressed={activeId === c.id}
          onClick={() => onSelect(c.id)}
        >
          {c.name}
        </button>
      ))}
    </nav>
  )
}
