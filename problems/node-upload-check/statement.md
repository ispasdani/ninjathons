A file-uploader app must never trust an uploaded file's name, type or size. Decide what to do with each upload.

Each upload is `FOLDER|ORIGINAL_NAME|MIME_TYPE|SIZE`. Process them in order:

1. **Sanitise the name**: keep only the part after the last `/` or `\`; Unicode-normalise with `normalize("NFKD")`; remove every character that isn't a letter, digit, `_`, `.`, `-` or space; turn runs of spaces into one `-`; remove leading dots and dashes. The extension is the text after the last `.` (lowercased), if that dot isn't the first character; the stem is the text before it.
2. Reject (output `rejected ORIGINAL_NAME: REASON`, nothing saved), checking in this order:
   - empty stem: `bad name`;
   - extension not one of `jpg`, `jpeg`, `png`, `gif`, `pdf`, `txt`: `type not allowed`;
   - MIME type not the one for that extension (`image/jpeg`, `image/png`, `image/gif`, `application/pdf`, `text/plain`): `type mismatch`;
   - `SIZE > maxBytes`: `too large`;
   - the folder's stored total plus `SIZE` above `quotaBytes`: `quota exceeded`.
3. Otherwise save it as `STEM.EXT` (the lowercased extension). If that name (ignoring case) is already used in the folder, use `STEM-1.EXT`, `STEM-2.EXT`…, the first free one. Output `saved FOLDER/NAME`.
