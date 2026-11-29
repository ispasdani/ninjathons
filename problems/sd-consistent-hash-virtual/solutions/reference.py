import bisect

def virtual_nodes(nodes: list[int], replicas: int, key_hashes: list[int]) -> list[int]:
    ring: list[int] = []
    owner: dict[int, int] = {}
    for nid in nodes:
        for r in range(replicas):
            h = (nid * 10007 + r * 97) % 1000003
            if h not in owner:
                owner[h] = nid
                ring.append(h)
    ring.sort()

    def lookup(kh: int) -> int:
        i = bisect.bisect_left(ring, kh)
        h = ring[i] if i < len(ring) else ring[0]
        return owner[h]

    return [lookup(kh) for kh in key_hashes]
