def message_queue(ops: list[int], vals: list[int]) -> list[int]:
    st, vi, out = [], 0, []
    for op in ops:
        if op == 0:
            st.append(vals[vi]); vi += 1
        elif op == 1:
            out.append(st.pop() if st else -1)
        else:
            out.append(st[-1] if st else -1)
    return out
