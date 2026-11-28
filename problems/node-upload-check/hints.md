## Hint

Treat the original name as hostile: `../../server.js` or `photo.jpg.exe` are classic tricks. Build your own safe name instead of using theirs.

## Hint

In the real app, `multer` gives you the file and its reported type; checking the file's first bytes (its "magic number") is stronger still, since the reported type comes from the client too.
