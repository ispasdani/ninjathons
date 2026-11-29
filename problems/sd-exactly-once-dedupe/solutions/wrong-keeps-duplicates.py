def exactly_once(batch_ids: list[str], processed: list[str]) -> list[str]:
    seen = set(processed)
    return [b for b in batch_ids if b not in seen]
