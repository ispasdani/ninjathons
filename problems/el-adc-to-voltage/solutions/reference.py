def adc_to_milli_volts(code: int, bits: int, vref_milli: int) -> int:
    return (code * vref_milli) // ((1 << bits) - 1)

