def api_key_allows(scopes: list[str], needed: str) -> bool:
    if "*" in scopes:
        return True
    return needed in scopes
