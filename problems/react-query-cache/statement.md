Data-fetching hooks like TanStack Query and SWR cache responses by key. Model their decisions.

Each request is `KEY TIME` (a component asks for `KEY` at `TIME`) or `KEY TIME invalidate` (marks the key's data as stale right away). Times never decrease. For each request:

- **No cached entry**, or it hasn't been used for **more than** `cacheTime` ms (garbage-collected): output `KEY loading`; fetch, and record the fetch time and last-use time as `TIME`.
- Cached and fetched **less than** `staleTime` ms ago: output `KEY fresh` (served from cache, no request).
- Cached but stale: output `KEY stale, refetching` (show the cached data straight away and refetch in the background); fetch time becomes `TIME`.

Using an entry (any of the last two) updates its last-use time. `invalidate` outputs `KEY invalidated` and makes cached data stale (it doesn't count as a use).
