export const PRICE_PER_SLAB = 550;

export function formatPrice(amount: number): string {
  return `₹${amount}`;
}

export function calculateSlabPrice(slabCount: number = 1): number {
  return PRICE_PER_SLAB * slabCount;
}

