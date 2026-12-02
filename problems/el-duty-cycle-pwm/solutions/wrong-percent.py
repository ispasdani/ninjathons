def duty_cycle_milli(high_time: int, period: int) -> int:
    return (100 * high_time) // period

