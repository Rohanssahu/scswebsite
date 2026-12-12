/** Owner-editable publication gate. Null/unapproved entries never publish amounts. */
export interface StartingPrice {
  service: string;
  amount: number | null;
  currency: 'INR' | 'USD';
  approvedForPublication: boolean;
}
export const startingPrices: StartingPrice[] = [
  'Basic local shop website', 'Business website', 'E-commerce website',
  'Android application', 'iOS application', 'Cross-platform mobile application',
  'Custom business software', 'Digital marketing', 'Website maintenance', 'Dedicated developer hiring',
].map(service => ({ service, amount: null, currency: 'INR', approvedForPublication: false }));

export function publishedStartingPrice(price: StartingPrice): string | null {
  if (!price.approvedForPublication || price.amount === null || !Number.isFinite(price.amount) || price.amount <= 0) return null;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: price.currency, maximumFractionDigits: 0 }).format(price.amount);
}
