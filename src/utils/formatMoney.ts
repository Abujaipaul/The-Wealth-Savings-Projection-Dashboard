export function formatMoney(
  amountInNgn: number,
  currency: "NGN" | "USD",
  rate: number
): string {
  // 1. If currency is "USD", divide amountInNgn by rate; otherwise keep amountInNgn
  const convertedAmount = currency === "USD" ? amountInNgn/rate : amountInNgn
  // 2. Pick locale: currency === "NGN" ? "en-NG" : "en-US"
  const locale = currency === "NGN" ? "en-NG" : "en-US"
  // 3. Return new Intl.NumberFormat(locale, { style: "currency", currency }).format(convertedAmount)
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(convertedAmount)
}


