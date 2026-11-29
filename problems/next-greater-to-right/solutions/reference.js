function nextGreater(nums) {
  const n = nums.length;
  const res = Array(n).fill(-1);
  const st = [];
  for (let i = 0; i < n; i++) {
    while (st.length && nums[st[st.length - 1]] < nums[i]) {
      res[st.pop()] = nums[i];
    }
    st.push(i);
  }
  return res;
}
