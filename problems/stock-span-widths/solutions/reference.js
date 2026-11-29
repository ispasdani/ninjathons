function stockSpan(prices) {
  const span = [];
  const st = [];
  for (let i = 0; i < prices.length; i++) {
    while (st.length && prices[st[st.length - 1]] <= prices[i]) st.pop();
    const prev = st.length ? st[st.length - 1] : -1;
    span.push(i - prev);
    st.push(i);
  }
  return span;
}
