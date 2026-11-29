def assign_partitions(n_partitions: int, consumer_ids: list[str]) -> list[str]:
    owners = sorted(consumer_ids)
    if not owners:
        return [""] * n_partitions
    return [owners[i % len(owners)] for i in range(n_partitions)]
