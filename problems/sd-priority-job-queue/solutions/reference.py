import heapq

def priority_queue(ops: list[int], priority: list[int], job_id: list[int]) -> list[int]:
    heap: list[tuple[int, int]] = []
    pi = ji = 0
    out: list[int] = []
    for op in ops:
        if op == 0:
            heapq.heappush(heap, (-priority[pi], job_id[ji]))
            pi += 1
            ji += 1
        else:
            out.append(heapq.heappop(heap)[1] if heap else -1)
    return out
