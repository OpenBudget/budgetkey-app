// A number in Hebrew's format, without trailing zeros: 1,234.5
export function formatNumber(value: number, fractionDigits: number): string {
  const result = Number(Number(value).toFixed(fractionDigits)).toLocaleString('he-IL');
  return result.indexOf('.') === -1 ? result : result.replace(/0+$/, '').replace(/\.$/, '');
}
