def leader_votes(votes: list[list[int]]) -> int:
    best_id, best_cnt = votes[0]
    for cid, cnt in votes[1:]:
        if cnt > best_cnt or (cnt == best_cnt and cid < best_id):
            best_id, best_cnt = cid, cnt
    return best_id
