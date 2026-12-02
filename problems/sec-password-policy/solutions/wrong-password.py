def password_policy(password, min_len):
    return [len(password) >= min_len, True, True, True, True]
