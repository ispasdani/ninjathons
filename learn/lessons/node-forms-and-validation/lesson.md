Forms are how users send data to a server-rendered app. Handling them well means three things: never trusting the input, telling people clearly what's wrong, and not losing what they typed.

## Receiving a form

```html
<form method="post" action="/books">
  <label for="title">Title</label>
  <input id="title" name="title" value="<%= values.title ?? '' %>">
  …
</form>
```

```js
app.use(express.urlencoded({ extended: true }));
app.post("/books", createBook);
```

## Validate on the server, always

Browser validation is a convenience; anyone can send a request without your form. **express-validator** chains sanitisers and validators per field:

```js
import { body, validationResult, matchedData } from "express-validator";

const validateBook = [
  body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 200 }).escape(),
  body("year").optional({ values: "falsy" }).isInt({ min: 0, max: 2100 }).withMessage("Year must be a whole number").toInt(),
  body("email").trim().toLowerCase().isEmail().withMessage("Enter a valid email"),
];

export const createBook = [
  validateBook,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("bookForm", { errors: errors.array(), values: req.body });
    }
    const data = matchedData(req);  // only validated, sanitised fields
    await db.createBook(data);
    res.redirect("/books");
  },
];
```

- **Sanitisers** (`trim`, `toLowerCase`, `escape`, `toInt`) change the value.
- **Validators** (`notEmpty`, `isEmail`, `isLength`, `isInt`) check it.
- They run **in order**, so `trim` before `notEmpty` rejects a value of only spaces.
- `optional()` skips a field that wasn't filled in.

The exercise has you implement this chain behaviour.

## Showing errors

When validation fails, re-render the form with a **400** status, the error messages next to their fields, and the values the user typed, so they only fix what's wrong. Never make someone retype a whole form.

## Post/Redirect/Get

After a successful `POST`, **redirect** instead of rendering a page. Otherwise refreshing the page re-submits the form, and the browser asks "Confirm form resubmission?", which creates duplicates when people click yes.

## Escaping: when?

There are two ways to prevent XSS: escape when **storing** (`escape()` in the chain) or when **displaying** (template escaping). Templates already escape by default, so many teams store the raw text and rely on output escaping, which keeps data clean for other uses like APIs. Doing both escapes twice and shows `&amp;amp;` to users. Pick one, consistently.
