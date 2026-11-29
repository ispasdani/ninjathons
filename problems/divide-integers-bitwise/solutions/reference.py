def divide(dividend: int, divisor: int) -> int:
    INT_MAX = 2147483647
    INT_MIN = -2147483648
    if dividend == INT_MIN and divisor == -1:
        return INT_MAX
    sign = -1 if (dividend < 0) ^ (divisor < 0) else 1
    a, b = abs(dividend), abs(divisor)
    quot = 0
    for i in range(31, -1, -1):
        if (a >> i) >= b:
            quot += 1 << i
            a -= b << i
    quot *= sign
    if quot > INT_MAX:
        return INT_MAX
    if quot < INT_MIN:
        return INT_MIN
    return quot
