Build the back end of a blog as a **REST API**, then two separate front ends that use it: a public site for reading and commenting, and a dashboard where authors write and publish.

## The API

- **Auth**: `POST /auth/login` returns a JWT; protected routes require `Authorization: Bearer …`.
- **Posts**: list, read, create, edit, publish, delete. Unpublished posts (drafts) are visible only to their author and admins.
- **Comments**: anyone can read; anyone (or only signed-in users, your choice) can comment on published posts; authors can delete comments on their posts.

## Part 1: the rules (checked)

The exercise checks the API's behaviour through a series of requests: authentication, who can see drafts (others get `404`, so drafts don't even reveal they exist), who can publish and delete, and commenting only on published posts. Getting the order of checks right (authenticate, find, authorise, validate) is the core skill.

## Part 2: build it

1. Prisma schema: `User` (role), `Post` (title, text, published, author), `Comment`.
2. Routers for `/auth`, `/posts`, `/posts/:id/comments`, with zod or express-validator for bodies.
3. JWT middleware that sets `req.user`; a `canEdit(user, post)` helper used by every write route.
4. CORS configured for your two front ends' origins.
5. Consistent JSON errors.

## Part 3: two front ends

- **Reader site**: lists published posts, shows a post with its comments, has a comment form.
- **Author dashboard**: login, a list of your posts with draft/published status, an editor (a `<textarea>`, or a rich-text editor such as TipTap), publish/unpublish buttons.

Both can be React apps built with Vite. Having two clients is the point: it makes you design the API as a real interface, not as an extension of one page.

## Tests

Use Supertest (next module) for the API: each permission rule deserves a test. Draft visibility in particular is easy to break.

## Stretch goals

- Slugs (`/posts/how-i-learned-node`) instead of ids.
- Markdown in posts, rendered safely (sanitise the HTML).
- Pagination and tags.
