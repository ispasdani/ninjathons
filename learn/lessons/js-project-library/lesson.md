Your first JavaScript project of the course: a small app to track the books you want to read. It's a classic first project because it uses everything from this module: a constructor (or class) for books, methods on the prototype, an array to hold them, and a little bookkeeping.

## Part 1: the logic (checked)

The exercise checks the heart of the app without any page: a list of books you can add to, remove from, toggle between read and unread, and print. Build it so that:

- each **book** knows its title, author, page count and read status, and has methods to **describe** itself and **toggle** its status;
- the **library** is an array of books, and commands operate on it by index.

Keep the two separate. A book shouldn't know about the library, and the library shouldn't reach inside books to flip fields directly: it calls `book.toggleRead()`.

## Part 2: the page (in your own editor)

Once the logic works, build the page around it. This part isn't checked, but it's where the project comes alive:

1. Write an HTML page with an empty container and a "New book" button.
2. Write a `render()` function that clears the container and creates a card for each book with `document.createElement`, including "Remove" and "Toggle read" buttons.
3. Give each card a `data-index` attribute (`card.dataset.index = i`) so the buttons know which book they belong to.
4. Open a `<dialog>` with a form when "New book" is clicked. On submit, call `event.preventDefault()` (there's no server to send it to), read the fields, add the book, close the dialog and call `render()`.

```js
const dialog = document.querySelector("dialog");
newBookButton.addEventListener("click", () => dialog.showModal());
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  library.push(new Book(data.get("title"), data.get("author"), Number(data.get("pages")), data.has("read")));
  dialog.close();
  form.reset();
  render();
});
```

## The key idea: one source of truth

The array of books is the truth; the page is just a picture of it. Never change the page directly and hope it matches the data. Change the data, then re-render. Every framework you'll meet later (React included) is built on this idea.

## Stretch goals

- Save the library in `localStorage` and load it on start, so it survives a refresh (you'll need `JSON.stringify` and `JSON.parse`, and to turn plain objects back into books).
- Sort and filter: unread first, or by author.
