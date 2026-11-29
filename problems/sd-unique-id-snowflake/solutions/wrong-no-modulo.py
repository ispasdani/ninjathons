def snowflake_ids(timestamps: list[int], machine_ids: list[int], sequences: list[int]) -> list[int]:
    return [t * 1000000 + m * 10000 + s for t, m, s in zip(timestamps, machine_ids, sequences)]
