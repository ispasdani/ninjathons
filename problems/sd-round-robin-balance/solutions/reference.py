def round_robin(n_servers: int, arrivals: list[int]) -> list[int]:
    return [i % n_servers for i in range(len(arrivals))]
