## Hint

Within one click, `set N` always computes from the value at the **start** of the click, however many updates came before it.

## Hint

Updater functions are applied in order to the result of the previous queued update. That's why `setCount(c => c + 1)` three times adds 3, but `setCount(count + 1)` three times adds 1.
