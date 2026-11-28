Screen reader users often navigate by pulling up a list of all the links, headings or buttons on a page, read without the surrounding text. Text that only makes sense in context ("click here", "read more", "×") turns those lists into nonsense.

## Link text

```html
<!-- Out of context: "Read more, read more, read more" -->
<p>Night buses return in March. <a href="/news/night-buses">Read more</a></p>

<!-- Better: the headline is the link -->
<h2><a href="/news/night-buses">Night buses return in March</a></h2>
```

- Describe the destination: "Download the 2027 transport plan (PDF, 2 MB)", not "click here".
- Mention file types and sizes for downloads.
- Links with the same text should go to the same place.
- Say when a link opens in a new tab, or better, don't open new tabs.

## Button names

Icon-only buttons need a name. `aria-label` provides it:

```html
<button type="button" aria-label="Close dialog">×</button>
<button type="button" aria-label="Share: Night buses return in March">↗</button>
```

Without it, a screen reader says "times, button" or just "button". When a list has many identical buttons, include what each one applies to.

## Visually hidden text

Sometimes you want text for screen readers that sighted users don't need. A standard utility class hides it visually but keeps it in the accessibility tree:

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

```html
<a href="/news/night-buses">Read more<span class="visually-hidden"> about night buses</span></a>
```

Don't use `display: none` or `visibility: hidden` for this: they hide content from screen readers too.

## Headings and labels

Headings should describe the section they introduce; labels should say exactly what's wanted ("Date of birth (DD/MM/YYYY)").

## Error messages

Say what's wrong **and** how to fix it, next to the field: "Enter an email address in the right format, like name@example.com" beats "Invalid input".

## Plain language

Short sentences, common words, one idea per paragraph, the important thing first. This helps people with cognitive disabilities, people reading in a second language, and everyone in a hurry.
