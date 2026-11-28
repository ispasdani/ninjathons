When the front end is a React app (or a mobile app), the server's job is to provide a **JSON API**. **REST** is the most common style: model your app as **resources** addressed by URLs, and act on them with HTTP methods.

## Resources and methods

| Request | Meaning | Success |
|---|---|---|
| `GET /notes` | list notes | `200` and an array |
| `POST /notes` | create a note | `201 Created`, `Location: /notes/7`, the new note |
| `GET /notes/7` | read one | `200` |
| `PUT /notes/7` | **replace** it entirely | `200` (or `204`) |
| `PATCH /notes/7` | **change part** of it | `200` |
| `DELETE /notes/7` | delete it | `204 No Content` |

Nested resources express relationships: `GET /posts/3/comments`. Use nouns in paths and let the method be the verb (`POST /notes`, not `POST /createNote`).

`GET` must never change anything (browsers and crawlers prefetch links), and `PUT` and `DELETE` should be **idempotent**: doing them twice has the same effect as once.

## Status codes tell the client what happened

| Code | Use when |
|---|---|
| `400 Bad Request` | the request is malformed (invalid JSON) |
| `401 Unauthorized` | no valid credentials |
| `403 Forbidden` | authenticated but not allowed |
| `404 Not Found` | no such resource (also for "exists, but you may not know it") |
| `405 Method Not Allowed` | the path exists but not with that method; include an `Allow` header |
| `409 Conflict` | it clashes with the current state (a duplicate, an edit conflict) |
| `422 Unprocessable Content` | well-formed but invalid data |
| `429 Too Many Requests` | rate limited |

The exercise has you implement a small notes API with exactly these behaviours.

## Errors in a consistent shape

```json
{ "error": { "code": "validation_failed", "message": "title is required", "field": "title" } }
```

Pick one error format and use it everywhere, so clients can handle errors generically.

## Validate everything

Reject unknown fields as well as missing ones: otherwise a client can sneak in `"isAdmin": true` (mass assignment). Validate with a schema library (zod, express-validator) and copy only the validated fields.

## Collections

- **Pagination**: `GET /notes?limit=20&cursor=…` (cursor-based is robust when data changes) or `?page=3`. Return the next cursor or a `Link` header.
- **Filtering and sorting** via query parameters: `?tag=work&sort=-createdAt`.

## Versioning

Clients you don't control (mobile apps) can't all update at once. Put a version in the URL (`/v1/notes`) or a header, and never make breaking changes to a published version.

## Document it

An OpenAPI description (generated or hand-written) lets people explore your API and generate client code. At minimum, a README listing endpoints, request bodies and responses.
