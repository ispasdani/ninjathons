def priority_queue(ops: list[int], priority: list[int], job_id: list[int]) -> list[int]:
    q, pi, ji, out = [], 0, 0, []
    for op in ops:
        if op == 0:
            q.append(job_id[ji]); pi += 1; ji += 1
        else:
            out.append(q.pop(0) if q else -1)
    return out
