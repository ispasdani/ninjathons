def ohms_current(volts_milli: int, resistance_ohms: int) -> int:
    return volts_milli // resistance_ohms + 1

