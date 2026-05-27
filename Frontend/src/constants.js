export const PLATFORM_FEE = 10;
export const MAX_SLICES = 10;

export const SLICE_CONFIG = {
  'Aloo Tikki': { price: 20, color: '#c8a97e', emoji: '🥔' },
  Paneer:       { price: 25, color: '#fff9c4', emoji: '🧀' },
  Cheese:       { price: 15, color: '#ffe082', emoji: '🫕' },
  Tomato:       { price: 10, color: '#ef5350', emoji: '🍅' },
  Onion:        { price: 10, color: '#ce93d8', emoji: '🧅' },
  Lettuce:      { price: 8,  color: '#81c784', emoji: '🥬' },
};

export const BREAD_COLOR = '#d4a55a';

// Calculate price including conditional pricing rules
export function calculatePrice(slices, quantity) {
  let basePrice = 0;

  // Sum slice prices (exclude bread - bread is free structure)
  const innerSlices = slices.slice(1, slices.length - 1);

  for (const s of innerSlices) {
    if (SLICE_CONFIG[s]) basePrice += SLICE_CONFIG[s].price;
  }

  // Rule: Cheese + Paneer together → discount 3
  const hasCheese = innerSlices.includes('Cheese');
  const hasPaneer = innerSlices.includes('Paneer');
  if (hasCheese && hasPaneer) basePrice -= 3;

  // Rule: Two consecutive Aloo Tikki → extra charge 2 (per pair)
  for (let i = 0; i < innerSlices.length - 1; i++) {
    if (innerSlices[i] === 'Aloo Tikki' && innerSlices[i + 1] === 'Aloo Tikki') {
      basePrice += 2;
    }
  }

  return basePrice * quantity + PLATFORM_FEE;
}
