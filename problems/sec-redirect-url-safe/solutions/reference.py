def redirect_safe(url: str, allowed_hosts: list[str]) -> bool:
    if url.startswith("/") and not url.startswith("//"):
        return True
    if url.startswith("http://"):
        rest = url[7:]
    elif url.startswith("https://"):
        rest = url[8:]
    else:
        return False
    host = rest.split("/")[0].split("?")[0]
    if "@" in host:
        host = host.split("@")[-1]
    if ":" in host:
        host = host.split(":")[0]
    return host in allowed_hosts
