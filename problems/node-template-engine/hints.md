## Hint

Process the template left to right, finding the next `{{`. For a section, find its matching close tag (counting nested sections with the same name) and render the inside recursively.

## Hint

Escaping by default is what makes templates safe: a user's name of `<script>` shows up as text. Use the raw form only for HTML you produced yourself.
