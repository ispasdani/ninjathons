def partition_pal(s: str) -> list[str]:
    return [s] if s == s[::-1] else []
