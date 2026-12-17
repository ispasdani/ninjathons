Parsing only means the text is legal. An email stored as an integer parses. A delete rule of set null on a required column parses too, and then a delete can never clear that column.

Read the message from the check. It names the column and the rule that disagree. Change that, and leave the rest of a correct starter alone.

```dbml
Table labels {
  id integer [pk]
  name text [not null]
}
```
