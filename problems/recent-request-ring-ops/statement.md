You are given a stream of ping times `times` in **strictly non-decreasing** order. After each ping at time `t`, return how many previous pings (including the current) fall in the inclusive window `[t - 3000, t]`.

## Constraints

- `1 <= times.length <= 10^4`
- `1 <= times[i] <= 10^5`
- `times` is sorted non-decreasing
