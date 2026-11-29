function divide(dividend, divisor) {
  const INT_MAX = 2147483647;
  const INT_MIN = -2147483648;
  if (dividend === INT_MIN && divisor === -1) return INT_MAX;
  const sign = (dividend < 0) ^ (divisor < 0) ? -1 : 1;
  let a = Math.abs(dividend);
  const b = Math.abs(divisor);
  let quot = 0;
  for (let i = 31; i >= 0; i--) {
    if (a >> i >= b) {
      quot += 1 << i;
      a -= b << i;
    }
  }
  quot *= sign;
  return Math.max(INT_MIN, Math.min(INT_MAX, quot));
}
