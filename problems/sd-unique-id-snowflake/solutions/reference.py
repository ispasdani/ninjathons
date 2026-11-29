def snowflake_ids(
    timestamps: list[int], machine_ids: list[int], sequences: list[int]
) -> list[int]:
    out: list[int] = []
    for ts, mid, seq in zip(timestamps, machine_ids, sequences):
        # Fits in signed 32-bit for ts%2000, mid%100, seq%10000.
        out.append((ts % 2000) * 1_000_000 + (mid % 100) * 10_000 + (seq % 10_000))
    return out
