import re
def tokenize(text: str) -> list[str]:
    return [t for t in re.split(r"[^a-zA-Z]+", text.lower()) if t]


