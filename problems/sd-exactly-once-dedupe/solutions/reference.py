def exactly_once(batch_ids: list[str], processed: list[str]) -> list[str]:
    seen_proc = set(processed)
    out: list[str] = []
    seen_batch: set[str] = set()
    for bid in batch_ids:
        if bid in seen_proc or bid in seen_batch:
            continue
        seen_batch.add(bid)
        out.append(bid)
    return out
