def voltage_divider(vin_milli: int, r1: int, r2: int) -> int:
    return (vin_milli * r2) // (r1 + r2)

