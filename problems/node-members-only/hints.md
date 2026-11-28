## Hint

Separate authentication (who are you?) from authorisation (what may you do?). Each event first checks the first, then the second.

## Hint

`401` means "log in first"; `403` means "logged in, but not allowed". Using the right one helps clients react correctly.
