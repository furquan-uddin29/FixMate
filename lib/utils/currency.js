const bdtFormatter = new Intl.NumberFormat('en-BD', {
  style: 'currency',
  currency: 'BDT',
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount in Bangladeshi Taka (BDT) using the ৳ symbol.
 * Rounds to nearest whole Taka to match converted BDT pricing.
 * @param {number|string|null|undefined} amount
 * @returns {string}
 */
export function formatBDT(amount) {
  const numeric = Number(amount);
  const safeValue = Number.isFinite(numeric) ? Math.round(numeric) : 0;
  const formatted = bdtFormatter.format(safeValue);
  // Ensure ৳ symbol is always shown even in environments with partial ICU data
  if (!formatted.includes('৳')) {
    return formatted.replace(/BDT\s*/i, '৳');
  }
  return formatted;
}
