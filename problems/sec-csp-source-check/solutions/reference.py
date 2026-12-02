def csp_source_allowed(source: str, allowed: list[str]) -> bool:
    if "*" in allowed:
        return True
    return source in allowed
