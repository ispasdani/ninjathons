import math
def tf_idf(doc_tokens: list[str], df: list[int], n_docs: int, vocab: list[str]) -> list[int]:
    idx = {w: i for i, w in enumerate(vocab)}
    counts = [0] * len(vocab)
    for t in doc_tokens:
        if t in idx:
            counts[idx[t]] += 1
    out = []
    for i, w in enumerate(vocab):
        tf = counts[i]
        if tf == 0:
            out.append(0)
            continue
        idf = math.log((n_docs + 1) / (df[i] + 1)) + 1
        out.append(int(1000 * tf * idf))
    return out


