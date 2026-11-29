def assign_partitions(n_partitions: int, consumer_ids: list[str]) -> list[str]:
    if not consumer_ids:
        return [""] * n_partitions
    return [consumer_ids[i % len(consumer_ids)] for i in range(n_partitions)]
