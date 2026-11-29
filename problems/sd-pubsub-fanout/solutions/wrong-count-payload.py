def pubsub(ops: list[int], topic: list[str], payload: list[int], sub_id: list[int]) -> list[int]:
    out = []
    for i, op in enumerate(ops):
        if op == 2:
            out.append(payload[i])
    return out
