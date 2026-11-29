def permute_tasks(tasks: list[str]) -> list[str]:
    result: list[str] = []
    path: list[str] = []
    used = [False] * len(tasks)

    def bt() -> None:
        if len(path) == len(tasks):
            result.append(",".join(path))
            return
        for i, t in enumerate(tasks):
            if used[i]:
                continue
            used[i] = True
            path.append(t)
            bt()
            path.pop()
            used[i] = False

    bt()
    return sorted(result)
