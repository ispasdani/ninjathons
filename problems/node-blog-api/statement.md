Build the rules of a blog's API, used by both a public reading site and an authors' dashboard. `users` lists `TOKEN:NAME:ROLE` with role `reader`, `author` or `admin`. Each request is `TOKEN METHOD PATH [TEXT…]`, where `TOKEN` is `-` for no token.

An unknown token is always `401 invalid token`. A post is **visible** to a request if it isn't deleted and it's published, or the requester is its author or an admin.

| Request | Behaviour |
|---|---|
| `GET /posts` | `200 ` + ids of visible posts, an unpublished one marked `*` (`1,2*`), or `-` |
| `POST /posts TEXT` | no token: `401 log in first`; reader: `403 authors only`; empty text: `422 text is required`; else `201 /posts/ID` (unpublished) |
| any `/posts/ID…` path | `404 no such post` if the post isn't visible (so drafts don't leak) |
| `GET /posts/ID` | `200 AUTHOR: TEXT (N comments)` |
| `POST /posts/ID/publish` | no token: `401 log in first`; not the author or an admin: `403 not your post`; else `200 published` |
| `DELETE /posts/ID` | same checks; else `204` (soft delete) |
| `POST /posts/ID/comments TEXT` | unpublished post: `409 post is not published`; empty: `422 text is required`; else `201 comment added` (author `guest` without a token) |
| `GET /posts/ID/comments` | `200 ` + `AUTHOR: TEXT` joined with ` | `, or `-` |

Anything else on an existing visible post: `405 method not allowed`.
