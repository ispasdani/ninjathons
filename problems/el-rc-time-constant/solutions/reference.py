def rc_tau_micro(r_ohms: int, c_nano: int) -> int:
    return (r_ohms * c_nano) // 1000

