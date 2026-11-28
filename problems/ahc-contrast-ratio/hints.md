## Hint

`parseInt(hex.slice(1), 16)` gives one number; shift and mask (`>> 16 & 255`, and so on) to get the channels. Or parse each pair separately.

## Hint

The ratio doesn't depend on which colour is the foreground: always divide the lighter by the darker.
