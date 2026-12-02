import math
MOD = 2**31

def _to_s32(v: int) -> int:
    v &= 0xFFFFFFFF
    if v >= 2**31:
        v -= 2**32
    return v

def _imul(a: int, b: int) -> int:
    return _to_s32(_to_s32(a) * _to_s32(b))

def _js_mod(x: int, n: int) -> int:
    return x - math.trunc(x / n) * n

def lcg_next(x: int) -> int:
    return _js_mod(_imul(x, 1103515245) + 12345, MOD)

def dropout_mask(n: int, keep_milli: int, seed: int) -> list[int]:
    out = []
    x = seed
    for _ in range(n):
        x = lcg_next(x)
        out.append(1 if _js_mod(x, 10000) < keep_milli else 0)
    return out


