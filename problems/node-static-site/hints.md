## Hint

Decode first, then check for `..`: an attacker can write `%2e%2e` instead of `..`.

## Hint

In a real server, after building the file path, also check that the resolved path still starts with the site folder. Two independent checks are better than one.
