DBML is the text form of the diagram. A table block is a box. A `Ref` is a line. When the target is on screen, matching it is reading the boxes and writing them down. When it isn't, the brief is the spec and the diagram beside the editor is only what you have written so far.

Names, types, nulls, keys and delete rules all count. A column in the wrong table is a different schema.

```dbml
Table notes {
  id integer [pk]
  body text [not null]
}
```
