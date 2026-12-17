Every foreign key has a delete rule.

- **restrict** keeps the parent while children point at it.
- **cascade** deletes the children with the parent.
- **set null** keeps the child and clears the foreign key. The column has to allow null.

A manager is another employee. `manager_id` can be empty, so set null fits. A book's author cannot be cleared if `author_id` is required, so restrict fits. Reviews of a deleted book cascade.

```dbml
Table comments {
  id integer [pk]
  post_id integer [not null]
}

Ref: comments.post_id > posts.id [delete: cascade]
```
