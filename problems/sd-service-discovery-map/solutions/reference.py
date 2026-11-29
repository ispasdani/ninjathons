def service_discover(ops: list[int], names: list[str], addrs: list[str]) -> list[str]:
    registry: dict[str, str] = {}
    out: list[str] = []
    for op, name, addr in zip(ops, names, addrs):
        if op == 0:
            registry[name] = addr
        elif op == 1:
            registry.pop(name, None)
        else:
            out.append(registry.get(name, ""))
    return out
