def duty_cycle_milli(high_time: int, period: int) -> int:
    return (10000 * high_time) // period

