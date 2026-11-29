def geo_route(
    user_regions: list[str], user_region: str, latency: list[int]
) -> str:
    _ = user_region
    best = user_regions[0]
    best_lat = latency[0]
    for reg, lat in zip(user_regions, latency):
        if lat < best_lat or (lat == best_lat and reg < best):
            best, best_lat = reg, lat
    return best
