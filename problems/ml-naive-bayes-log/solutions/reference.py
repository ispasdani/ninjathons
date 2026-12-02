def naive_bayes_predict(log_priors: list[int], log_likelihoods: list[list[int]], features: list[int]) -> int:
    best_score = None
    best_cls = 0
    for c, lp in enumerate(log_priors):
        score = lp + sum(log_likelihoods[c][f] for f in features)
        if best_score is None or score > best_score or (score == best_score and c < best_cls):
            best_score = score
            best_cls = c
    return best_cls


