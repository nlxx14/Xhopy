/** Format a minor-unit amount (e.g. cents) for display. Display only — the server owns totals. */
export function formatMoney(amountMinor: number, currency: string): string {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(
    amountMinor / 100,
  )
}
