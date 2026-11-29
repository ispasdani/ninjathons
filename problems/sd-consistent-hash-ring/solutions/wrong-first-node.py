def consistent_hash(ring: list[int], key_hashes: list[int]) -> list[int]:
    return [ring[0]] * len(key_hashes)
