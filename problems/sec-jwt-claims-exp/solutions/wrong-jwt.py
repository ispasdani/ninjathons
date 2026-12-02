def jwt_claims_valid(exp, nbf, now):
    return now < exp
