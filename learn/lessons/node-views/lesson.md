A server-rendered app builds HTML from **templates**: HTML files with placeholders that are filled with data for each request.

## Setting up EJS

EJS (Embedded JavaScript) is a popular, minimal choice:

```bash
npm install ejs
```

```js
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.get("/", async (req, res) => {
  const messages = await db.getMessages();
  res.render("index", { title: "Message board", messages });
});
```

```ejs
<!-- views/index.ejs -->
<h1><%= title %></h1>
<ul>
  <% for (const m of messages) { %>
    <li><%= m.author %>: <%= m.text %></li>
  <% } %>
</ul>
<% if (messages.length === 0) { %>
  <p>No messages yet.</p>
<% } %>
```

- `<%= value %>` outputs a value, **escaped**.
- `<%- value %>` outputs it **raw** (unescaped).
- `<% code %>` runs JavaScript without output: loops and conditions.

## Escaping is your XSS protection

If a user posts a message containing `<script>stealCookies()</script>`, escaping turns it into harmless text (`&lt;script&gt;…`). Output it raw and that script runs in every visitor's browser: a **cross-site scripting** attack. So:

- Use the escaping form for anything that came from a user, a database or a URL.
- Use the raw form only for HTML you generated yourself, like an included partial.

## Partials and layouts

Avoid copying the header into every page:

```ejs
<%- include("partials/header", { title }) %>
<main>…</main>
<%- include("partials/footer") %>
```

## Data in views

Pass everything a view needs in the `render` call. Data every page needs (the current user, flash messages) can go on `res.locals` in a middleware, and is then available in all views.

## Logic-less templates

Engines like Mustache and Handlebars deliberately allow almost no logic: just values, sections that repeat for lists or appear for truthy values, and inverted sections for "else". That keeps logic in controllers, where it can be tested. The exercise has you build a small Mustache-style engine, escaping included, which shows exactly how a template becomes HTML.

## Other choices

Pug (indentation-based), Handlebars, Nunjucks, and server-side JSX via frameworks. They all do the same job; pick one, and keep templates about presentation.
