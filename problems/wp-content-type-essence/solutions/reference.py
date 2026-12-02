def content_type_essence(header: str) -> str:
    return header.split(";", 1)[0].strip().lower()
