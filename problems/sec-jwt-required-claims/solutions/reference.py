def has_required_claims(keys: list[str], required: list[str]) -> bool:
    keyset = set(keys)
    return all(r in keyset for r in required)
