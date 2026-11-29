def pubsub(
    ops: list[int], topic: list[str], payload: list[int], sub_id: list[int]
) -> list[int]:
    subs: dict[str, set[int]] = {}
    si = 0
    out: list[int] = []
    for i, op in enumerate(ops):
        t = topic[i]
        if op == 0:
            subs.setdefault(t, set()).add(sub_id[si])
            si += 1
        elif op == 1:
            subs.get(t, set()).discard(sub_id[si])
            si += 1
        else:
            out.append(len(subs.get(t, set())))
    return out
