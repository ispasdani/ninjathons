def parse_bearer(header):
    return header.split()[-1] if header else ""
