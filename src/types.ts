export interface Category {
  id: string
  name: string
}

export interface Product {
  id: string
  name: string
  categoryId: string
  /** Price in minor units (e.g. cents). Never use floats for money. */
  priceMinor: number
  /** Original price in minor units, only when a real discount exists. */
  originalPriceMinor?: number
  currency: string
  /** Units available. 0 = out of stock. */
  stock: number
  imageUrl?: string
  imageAlt?: string
}

export interface Campaign {
  id: string
  title: string
  description: string
  href: string
  featured?: boolean
}
