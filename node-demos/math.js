export const PI = 3.14159;

export function circleArea(r) {
  return PI * r * r;
}

export default function round(value, digits = 2) {
  return Number(value.toFixed(digits));
}
