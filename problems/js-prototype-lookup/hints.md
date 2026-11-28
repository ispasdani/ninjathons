## Hint

Store each object's parent and own properties in a lookup table, then walk up from the queried object until the parent is `null`.

## Hint

The first match wins: a property on the object itself **shadows** one with the same name further up.
