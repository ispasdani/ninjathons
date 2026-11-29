def permute_tasks(tasks: list[str]) -> list[str]:
    if len(tasks) <= 1:
        return [",".join(tasks)]
    a = ",".join(tasks)
    b = ",".join([tasks[1], tasks[0]] + tasks[2:])
    return sorted({a, b})
