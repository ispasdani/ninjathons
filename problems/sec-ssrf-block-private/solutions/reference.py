def ssrf_host_blocked(host: str) -> bool:
    h = host.lower().strip()
    if h in ("localhost", "metadata.google.internal", "::1"):
        return True
    if h == "127.0.0.1" or h == "169.254.169.254":
        return True
    if h.startswith("10."):
        return True
    if h.startswith("192.168."):
        return True
    if h.startswith("172."):
        parts = h.split(".")
        if len(parts) >= 2 and parts[1].isdigit():
            second = int(parts[1])
            if 16 <= second <= 31:
                return True
    return False
