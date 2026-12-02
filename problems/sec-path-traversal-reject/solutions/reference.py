def path_safe(path: str) -> bool:
    if "\x00" in path:
        return False
    if path.startswith("/") or path.startswith("\\"):
        return False
    parts = path.replace("\\", "/").split("/")
    return ".." not in parts
