import math

def softmax(logits: list[int]) -> list[int]:
    mx = max(logits)
    exps = [math.exp(l - mx) for l in logits]
    s = sum(exps)
    return [int(10000 * e / s) for e in exps]

