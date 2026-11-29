import bisect

def consistent_hash(ring: list[int], key_hashes: list[int]) -> list[int]:
    out: list[int] = []
    for kh in key_hashes:
        i = bisect.bisect_left(ring, kh)
        out.append(ring[i] if i < len(ring) else ring[0])
    return out
