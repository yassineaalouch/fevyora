export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price || price <= 0) return null;
  const percent = Math.round(((compareAt - price) / compareAt) * 100);
  return percent > 0 ? percent : null;
}
