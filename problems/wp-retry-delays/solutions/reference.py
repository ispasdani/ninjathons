def retry_delays(attempts: int, base_ms: int) -> list[int]:
    return [base_ms * (2**i) for i in range(attempts)]
