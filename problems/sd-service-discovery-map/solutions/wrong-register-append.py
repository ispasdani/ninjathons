def service_discover(ops: list[int], names: list[str], addrs: list[str]) -> list[str]:
    out = []
    for op, name, addr in zip(ops, names, addrs):
        if op == 2:
            out.append(addr)
        else:
            out.append("")
    return out
