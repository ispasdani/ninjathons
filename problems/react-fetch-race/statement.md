A search box fetches results in an effect every time the query changes. Responses can arrive **out of order**, so a slow response for an old query can overwrite the results for the new one. The fix is an `ignore` flag set in the effect's cleanup.

Each request is `QUERY SENT_AT LATENCY`: sent at `SENT_AT`, its response arrives at `SENT_AT + LATENCY`. Requests are listed in the order they were sent (`SENT_AT` never decreases).

Process responses in arrival order (ties in request order). When a response arrives:

- without `ignoreStale`, it's always displayed;
- with `ignoreStale`, it's displayed only if it belongs to the **latest request sent so far** (at that moment, ties going to the later request); otherwise it's ignored.

Output `TIME QUERY` for every response displayed, then `final QUERY` (or `final none`).
