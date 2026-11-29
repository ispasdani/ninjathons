def shard_by_mod(shard_count: int, keys: list[int]) -> list[int]:
    return [((k % shard_count) + shard_count) % shard_count for k in keys]
