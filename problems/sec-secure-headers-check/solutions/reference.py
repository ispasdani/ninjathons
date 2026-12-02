REQUIRED_HEADERS = [
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Strict-Transport-Security",
    "Referrer-Policy",
]


def missing_security_headers(present: list[str]) -> list[str]:
    present_set = set(present)
    return sorted(h for h in REQUIRED_HEADERS if h not in present_set)