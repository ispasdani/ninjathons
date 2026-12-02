def paginate(items: list[int], page: int, page_size: int) -> list[int]:
    if page_size <= 0 or page < 1:
        return []
    start = (page - 1) * page_size
    if start >= len(items):
        return []
    return items[start : start + page_size]
