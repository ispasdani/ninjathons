def retry_backoff(max_attempts: int, base_delay: int, successes_on_attempt: list[int]) -> int:
    for a in range(max_attempts):
        if a < len(successes_on_attempt) and successes_on_attempt[a] == 1:
            return base_delay * a
    return -1
