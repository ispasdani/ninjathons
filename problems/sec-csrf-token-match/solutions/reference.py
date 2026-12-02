def csrf_match(session_token: str, form_token: str) -> bool:
    return session_token == form_token
