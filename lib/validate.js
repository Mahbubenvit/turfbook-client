// server-এর মতো একই নিয়ম।
// বাংলাদেশি নম্বর: +880 1712-345678, 017 1234 5678 -> 01712345678
// অন্য দেশ: +49 1766 0378672 -> +4917660378672
export function normalizePhone(value) {
  const clean = value.replace(/[\s\-().]/g, "");
  if (/^(\+?88)?01\d{9}$/.test(clean)) return clean.slice(-11);
  if (/^\+[1-9]\d{7,14}$/.test(clean)) return clean;
  return null;
}
