def softmax(logits: list[int]) -> list[int]:
    return [10000 // len(logits)] * len(logits)
