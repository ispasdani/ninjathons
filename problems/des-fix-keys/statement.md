The starter parses, and it is wrong. The target stays hidden. Fix it so that:

- `posts.id` is an identity primary key.
- `posts.title` is required.
- `posts.author_id` is required and references `users.id`.
- Deleting a user is refused while a post points at them. Do not use set null.
