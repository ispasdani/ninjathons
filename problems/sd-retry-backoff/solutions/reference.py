def retry_backoff(
    max_attempts: int, base_delay: int, successes_on_attempt: list[int]
) -> int:
    total = 0
    for a in range(max_attempts):
        if a < len(successes_on_attempt) and successes_on_attempt[a] == 1:
            return total
        total += base_delay * (2**a)
    return -1
