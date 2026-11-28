Build the request handling of an inventory app with **categories** and **items** (each item belongs to one category). Each request is `METHOD PATH [JSON_BODY]`. Ids start at 1 for each table and are never reused.

| Request | Response |
|---|---|
| `GET /categories` | `200 ` + each category as `NAME(ITEM_COUNT)` in creation order, joined with `, ` (or `-`) |
| `POST /categories {"name"}` | `201 /categories/ID`; `400 name is required` (missing or blank after trimming); `409 category exists` (same name, ignoring case) |
| `DELETE /categories/ID` | `204`; `404 no such category`; `409 category has items` (like a foreign key with `ON DELETE RESTRICT`) |
| `GET /categories/ID/items` | `200 ` + its items sorted by name (`localeCompare`, `"en"`) as `NAME xQTY` joined with `, ` (or `-`); `404 no such category` |
| `POST /items {"name","qty","categoryId"}` | `201 /items/ID`; in this order: `400 name is required`, `400 qty must be a whole number from 0`, `400 unknown category` |
| `PATCH /items/ID {"qty"?, "categoryId"?}` | `200 NAME xQTY` after applying the given fields; `404 no such item`, then the same `400`s for the given fields |
| `DELETE /items/ID` | `204` or `404 no such item` |

Any other method on `/categories…` or `/items…` paths: `405 method not allowed`. Other paths: `404 not found`.
