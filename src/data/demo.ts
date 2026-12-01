import type { Campaign, Category, Product } from '../types'

/**
 * DEMO / SEED DATA — development only.
 * Not real products, prices, or stock. Replaced by API data in the catalog batch.
 * In production builds the storefront receives empty lists and hides these modules.
 */

const demoCategories: Category[] = [
  { id: 'cat-a', name: 'Category A' },
  { id: 'cat-b', name: 'Category B' },
  { id: 'cat-c', name: 'Category C' },
  { id: 'cat-d', name: 'Category D' },
]

const demoProducts: Product[] = [
  { id: 'p1', name: 'Demo Product 1', categoryId: 'cat-a', priceMinor: 1999, currency: 'USD', stock: 12 },
  { id: 'p2', name: 'Demo Product 2 with a deliberately long name to test wrapping', categoryId: 'cat-a', priceMinor: 4950, originalPriceMinor: 5900, currency: 'USD', stock: 3 },
  { id: 'p3', name: 'Demo Product 3', categoryId: 'cat-b', priceMinor: 2500, currency: 'USD', stock: 0 },
  { id: 'p4', name: 'Demo Product 4', categoryId: 'cat-b', priceMinor: 12000, currency: 'USD', stock: 8 },
  { id: 'p5', name: 'Demo Product 5', categoryId: 'cat-c', priceMinor: 899, currency: 'USD', stock: 40 },
  { id: 'p6', name: 'Demo Product 6', categoryId: 'cat-d', priceMinor: 3200, currency: 'USD', stock: 5 },
]

const demoCampaigns: Campaign[] = [
  { id: 'c1', title: 'Demo featured campaign', description: 'Placeholder editorial banner. Replace with approved campaign content.', href: '#', featured: true },
  { id: 'c2', title: 'Demo campaign 2', description: 'Supporting tile.', href: '#' },
  { id: 'c3', title: 'Demo campaign 3', description: 'Supporting tile.', href: '#' },
]

const isDev = import.meta.env.DEV

export const categories: Category[] = isDev ? demoCategories : []
export const products: Product[] = isDev ? demoProducts : []
export const campaigns: Campaign[] = isDev ? demoCampaigns : []
export const isDemoData = isDev
