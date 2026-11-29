def shard_by_mod(shard_count: int, keys: list[int]) -> list[int]:
    return [abs(k) % shard_count for k in keys]
