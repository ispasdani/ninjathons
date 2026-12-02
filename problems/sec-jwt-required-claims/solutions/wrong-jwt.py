def has_required_claims(keys, required):
    return any(r in keys for r in required)
