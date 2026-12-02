def led_resistor(v_supply_milli: int, v_led_milli: int, i_led_milli: int) -> int:
    if i_led_milli <= 0 or v_supply_milli <= v_led_milli:
        return 0
    return (v_supply_milli - v_led_milli) // i_led_milli

