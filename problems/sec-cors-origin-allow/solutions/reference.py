def cors_allow(origin: str, allowed: list[str]) -> bool:
    if "*" in allowed:
        return True
    return origin in allowed
