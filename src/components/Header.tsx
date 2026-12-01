import { useId } from 'react'

interface HeaderProps {
  query: string
  onQueryChange: (value: string) => void
  cartCount: number
}

export function Header({ query, onQueryChange, cartCount }: HeaderProps) {
  const searchId = useId()

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="XHlopy home">XHlopy</a>

        <nav aria-label="Primary" className="primary-nav">
          <a href="#top-products">Top Products</a>
          <a href="#daily-interest">Daily Interest</a>
        </nav>

        <form
          className="search"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor={searchId} className="visually-hidden">Search products</label>
          <input
            id={searchId}
            type="search"
            placeholder="Search products"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </form>

        <div className="header-actions">
          {/* Account flow arrives in the identity batch; no dead control is rendered. */}
          <button type="button" className="icon-btn" aria-label={`Cart, ${cartCount} items`}>
            <span aria-hidden="true">Cart</span>
            <span className="badge" aria-hidden="true">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
