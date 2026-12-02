def csrf_match(session_token, form_token):
    return bool(session_token and form_token)
