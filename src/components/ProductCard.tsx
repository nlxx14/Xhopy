import type { Product } from '../types'
import { formatMoney } from '../lib/money'

interface ProductCardProps {
  product: Product
  onAdd: (product: Product) => void
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const inStock = product.stock > 0
  const hasDiscount =
    product.originalPriceMinor !== undefined &&
    product.originalPriceMinor > product.priceMinor

  return (
    <article className="product-card">
      <div className="product-media">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt ?? product.name}
            loading="lazy"
            width={400}
            height={400}
          />
        ) : (
          <span className="media-placeholder" aria-hidden="true">No image</span>
        )}
      </div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">
        <span>{formatMoney(product.priceMinor, product.currency)}</span>
        {hasDiscount && (
          <s className="product-original">
            <span className="visually-hidden">Original price </span>
            {formatMoney(product.originalPriceMinor!, product.currency)}
          </s>
        )}
      </p>
      <p className={inStock ? 'stock in' : 'stock out'}>
        {inStock ? 'In stock' : 'Out of stock'}
      </p>
      <button
        type="button"
        className="btn btn-primary"
        disabled={!inStock}
        onClick={() => onAdd(product)}
      >
        Add to Cart
      </button>
    </article>
  )
}
