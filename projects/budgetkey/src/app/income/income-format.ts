import { formatNumber } from '../category-bubbles/format-number';

// Amounts as the income page shows them: 587 מיליארד, 1.25 מיליון

const SCALES: [number, string][] = [
  [1e9, 'מיליארד'],
  [1e6, 'מיליון'],
  [1e3, 'אלפי'],
];

function scaleOf(value: number) {
  return SCALES.find(([scale]) => Math.abs(value) >= scale);
}

// The amount in its scale, without the scale's name: 587
export function bareFormatValue(value: number, fractionDigits: number): string {
  const scale = scaleOf(value);
  return formatNumber(scale ? value / scale[0] : value, fractionDigits);
}

// The scale's name: מיליארד
export function valueSuffix(value: number): string {
  return scaleOf(value)?.[1] || '';
}

// Both: 587 מיליארד
export function formatNumberWithSuffix(value: number, fractionDigits: number): string {
  // Rounding errors of what should be 0 (a balanced tax game) show as 0, not -0
  if (Math.abs(value) < 1) {
    value = 0;
  }
  const suffix = valueSuffix(value);
  return bareFormatValue(value, fractionDigits) + (suffix ? ' ' + suffix + ' ' : '');
}
