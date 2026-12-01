import type { Product } from '../types'
import { ProductCard } from './ProductCard'

interface TopProductsProps {
  products: Product[]
  hasAnyProducts: boolean
  onAdd: (product: Product) => void
}

export function TopProducts({ products, hasAnyProducts, onAdd }: TopProductsProps) {
  // No catalog at all: hide the module rather than show a placeholder.
  if (!hasAnyProducts) return null

  return (
    <section id="top-products" className="container section" aria-labelledby="top-products-title">
      <h2 id="top-products-title">Top Products</h2>
      {products.length === 0 ? (
        <p className="empty" role="status">No products match your search.</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  )
}
