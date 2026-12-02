def login_rate_limit(
    max_fails: int,
    fails: list[int],
    lock_minutes: int,
    now: int,
    last_fail_times: list[int],
) -> bool:
    window_start = now - lock_minutes
    count = 0
    for f, t in zip(fails, last_fail_times):
        if f > 0 and t > window_start:
            count += 1
    return count < max_fails
