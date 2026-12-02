def hash_password(password, salt, rounds):
    return password + ':' + salt
