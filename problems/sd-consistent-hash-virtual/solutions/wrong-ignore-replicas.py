def virtual_nodes(nodes: list[int], replicas: int, key_hashes: list[int]) -> list[int]:
    ring = sorted(set(nodes))
    out = []
    for kh in key_hashes:
        for h in ring:
            if h >= kh:
                out.append(h)
                break
        else:
            out.append(ring[0])
    return out
