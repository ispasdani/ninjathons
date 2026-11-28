Implement a REST API for notes with the right status codes. Each request is `METHOD PATH [JSON_BODY]`.

| Request | Success |
|---|---|
| `GET /notes` | `200 [ID:TITLE,…]` in creation order |
| `POST /notes` | `201 Location: /notes/ID` (ids from 1, never reused) |
| `GET /notes/ID` | `200 ID:TITLE:BODY` |
| `PUT /notes/ID` | replaces the note (a missing `body` becomes `""`): `200 ID:TITLE:BODY` |
| `PATCH /notes/ID` | updates only the given fields: `200 ID:TITLE:BODY` |
| `DELETE /notes/ID` | `204` |

Errors, checked in this order:

- Paths other than `/notes` and `/notes/ID` (a query string is ignored): `404`.
- A body that isn't valid JSON: `400 invalid JSON`.
- Wrong method: `405 Allow: GET, POST` on `/notes`, `405 Allow: GET, PUT, PATCH, DELETE` on `/notes/ID`.
- No such note: `404`.
- Validation (`422 …`): the body must be an object (`body must be a JSON object`) with no fields but `title` and `body` (`unknown field NAME`); `title` (required for POST and PUT, optional for PATCH) must be a non-blank string (`title is required`) of at most 100 characters (`title is too long`); `body` if present must be a string (`body must be a string`).
- Titles are stored trimmed and must be unique among other notes: `409 title already used`.
