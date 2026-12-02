def redirect_safe(url, allowed_hosts):
    return url.startswith("/")
