export function cleanText(value) {
  if (value === null || value === undefined) return '';

  return String(value)
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanTextArray(values) {
  return values.map(cleanText).filter(Boolean);
}
