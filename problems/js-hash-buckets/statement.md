See how a hash map spreads keys over its buckets. The hash of a key for a table with `cap` buckets is computed character by character: start with `h = 0`, and for each character do `h = (h * 31 + charCode) % cap`.

Insert `keys` in order into a table that starts with `capacity` buckets. A key already in the table isn't added again. Whenever adding a **new** key makes the number of stored keys greater than `cap × loadFactor`, the table doubles its bucket count; output `grow NEWCAP` at that moment.

After handling each key (new or not), output `KEY -> BUCKET`, its bucket in the current table. At the end output `longest N`: the largest number of stored keys sharing one bucket in the final table.

## Constraints

- Up to 2000 keys of 1 to 20 lowercase letters; `1 <= capacity <= 64`; `0.5 <= loadFactor <= 1`.
