def restore_ip(s: str) -> list[str]:
    if len(s) < 4:
        return []
    return [f"{s[0]}.{s[1]}.{s[2]}.{s[3:]}"]
