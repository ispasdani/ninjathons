def retry_delays(attempts: int, base_ms: int) -> list[int]:
    return [base_ms] * attempts
