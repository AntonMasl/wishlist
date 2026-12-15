const priceFormat = new Intl.NumberFormat('ru-Ru', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function formatPrice(price: number) {
  return priceFormat.format(price)
}
