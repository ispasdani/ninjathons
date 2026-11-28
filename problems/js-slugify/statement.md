Here's a test file someone wrote before the function existed. Write `slugify(title)` so every test passes. The hidden tests check the same rules on more titles.

```js
test("lowercases and joins words with hyphens", () => {
  expect(slugify("Hello World")).toBe("hello-world");
});
test("drops punctuation and collapses runs of separators", () => {
  expect(slugify("  Hello,   World!! ")).toBe("hello-world");
});
test("keeps digits", () => {
  expect(slugify("Top 10 Tips for 2026")).toBe("top-10-tips-for-2026");
});
test("turns & into 'and'", () => {
  expect(slugify("Salt & Pepper")).toBe("salt-and-pepper");
});
test("removes accents", () => {
  expect(slugify("Crème brûlée à São Paulo")).toBe("creme-brulee-a-sao-paulo");
});
test("is at most 60 characters and never ends with a hyphen", () => {
  expect(slugify("a".repeat(59) + " b c")).toBe("a".repeat(59));
});
test("can be empty", () => {
  expect(slugify("!!!")).toBe("");
});
```

In other words: remove accents, lowercase, replace `&` with ` and `, replace every run of characters other than `a`–`z` and `0`–`9` with a single `-`, trim hyphens from both ends, cut to 60 characters and trim a trailing hyphen again.

## Constraints

- `0 <= title.length <= 300`
