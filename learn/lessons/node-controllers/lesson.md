Route files should be a readable map of the app's URLs. The work of handling each request goes in **controllers**: functions that read the request, call the data layer, and send a response.

```js
// routes/books.js
import * as books from "../controllers/booksController.js";

router.get("/", books.list);
router.get("/:id", books.show);
router.post("/", books.create);

// controllers/booksController.js
import * as db from "../db/queries.js";

export async function show(req, res) {
  const book = await db.getBook(Number(req.params.id));
  if (!book) return res.status(404).render("404");
  res.render("book", { book });
}
```

## Where request data comes from

| Source | Example URL or body | In Express |
|---|---|---|
| route params | `/books/42` | `req.params.id` → `"42"` |
| query string | `/books?sort=title&tag=a&tag=b` | `req.query` → `{ sort: "title", tag: ["a", "b"] }` |
| form body | `title=Dune&year=1965` | `req.body` (with `express.urlencoded()`) |
| JSON body | `{"title":"Dune"}` | `req.body` (with `express.json()`) |

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
```

## Query strings, in detail

`?tag=a&tag=b` repeats a key, which becomes an array. With the extended parser, brackets build nested objects: `?filter[price][max]=50` becomes `{ filter: { price: { max: "50" } } }`, and `ids[]=1&ids[]=2` an array. `+` means a space, and `%C3%A9` is `é`. The exercise has you write this parser.

Two consequences to remember:

- **Everything is a string.** `page=2` gives `"2"`. Convert and validate: `Number(req.query.page) || 1`.
- **The shape isn't guaranteed.** A value you expect to be a string can arrive as an array or an object if someone crafts the URL. Validate before using it, especially before passing it to a database query.

## Errors in async controllers

In Express 5, a rejected promise from an async handler goes to your error-handling middleware automatically. In Express 4 you had to catch it yourself (or use a wrapper like `express-async-handler`), otherwise the request hung. Either way, have one central error handler (in the middleware lesson) rather than `try…catch` in every controller.

## Keep controllers thin

A good controller is a few lines: parse input, call a function in a service or data module, choose a response. Database queries and business rules live elsewhere, where they can be reused and tested without HTTP.
