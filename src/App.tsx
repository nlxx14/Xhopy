import { useMemo, useState } from 'react'
import './App.css'
import { campaigns, categories, isDemoData, products } from './data/demo'
import type { Product } from './types'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { CategoryNav } from './components/CategoryNav'
import { TopProducts } from './components/TopProducts'
import { DailyInterest } from './components/DailyInterest'
import { Footer } from './components/Footer'

function App() {
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState<string | null>(null)
  // Client-side cart count for the shell only. The server-authoritative cart arrives in the checkout batch.
  const [cartCount, setCartCount] = useState(0)
  const [status, setStatus] = useState('')

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (categoryId === null || p.categoryId === categoryId) &&
        (q === '' || p.name.toLowerCase().includes(q)),
    )
  }, [query, categoryId])

  function handleAdd(product: Product) {
    setCartCount((n) => n + 1)
    setStatus(`${product.name} added to cart`)
  }

  return (
    <>
      <Header query={query} onQueryChange={setQuery} cartCount={cartCount} />
      {isDemoData && (
        <p className="demo-banner" role="note">
          Development demo data. Not real products, prices or stock.
        </p>
      )}
      <main id="main">
        <Hero />
        <CategoryNav categories={categories} activeId={categoryId} onSelect={setCategoryId} />
        <TopProducts
          products={visibleProducts}
          hasAnyProducts={products.length > 0}
          onAdd={handleAdd}
        />
        <DailyInterest campaigns={campaigns} />
        <div className="visually-hidden" role="status" aria-live="polite">{status}</div>
      </main>
      <Footer />
    </>
  )
}

export default App
