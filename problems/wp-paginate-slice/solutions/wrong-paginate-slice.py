def paginate(items: list[int], page: int, page_size: int) -> list[int]:
    return items[:page_size]
