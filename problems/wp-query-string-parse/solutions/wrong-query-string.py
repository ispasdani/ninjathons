def parse_query(qs: str) -> list[str]:
    return sorted(qs.split('&'))
