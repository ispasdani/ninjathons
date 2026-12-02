def jwt_claims_valid(exp: int, nbf: int, now: int) -> bool:
    if now >= exp:
        return False
    if nbf != 0 and now < nbf:
        return False
    return True
