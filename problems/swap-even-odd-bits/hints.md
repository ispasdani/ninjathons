## Hint

Isolate even-index bits and odd-index bits with masks: `0xAAAAAAAA` and `0x55555555`.

## Hint

`(n & 0xAAAAAAAA) >> 1 | (n & 0x55555555) << 1` performs all swaps in parallel.
