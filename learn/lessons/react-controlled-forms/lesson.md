In plain HTML, an input keeps its own value. In React you usually make the input **controlled**: its value comes from state, and every keystroke updates that state.

```jsx
function NameField() {
  const [name, setName] = useState("");
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
```

React's state is the single source of truth: the input shows exactly what the state says.

## Why bother?

Because you can now do things with the value as it changes:

- show live validation ("3 more characters"),
- disable the submit button until the form is valid,
- **transform** input: uppercase a code, keep only digits, format a phone number as it's typed.

```jsx
const [digits, setDigits] = useState("");
<input
  inputMode="numeric"
  value={formatPhone(digits)}
  onChange={(e) => setDigits(e.target.value.replace(/\D/g, "").slice(0, 10))}
/>
```

Store the **raw** value (the digits) and format it during render. Storing the formatted text means Backspace deletes a bracket instead of a digit, and the cursor jumps around. The exercise has you build this field.

## Many fields

One state object and one change handler, using each input's `name`:

```jsx
const [form, setForm] = useState({ email: "", password: "" });

function handleChange(e) {
  const { name, value, type, checked } = e.target;
  setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
}

<input name="email" value={form.email} onChange={handleChange} />
```

## Submitting

```jsx
<form onSubmit={(e) => { e.preventDefault(); save(form); }}>
```

Handle `onSubmit` on the form (not `onClick` on the button) so pressing Enter works too.

## Other controls

- Checkbox: `checked={value}` and `e.target.checked`.
- Select and textarea: `value` works just like on an input.
- File inputs are always uncontrolled; read `e.target.files`.

## Uncontrolled inputs

Sometimes you don't need every keystroke: read the values on submit instead, with `new FormData(e.currentTarget)`. With React 19's form **actions** (`<form action={saveAction}>`), this style is becoming more common for simple forms.

## Form libraries

Large forms with complex validation benefit from **React Hook Form** (fast, uncontrolled under the hood) with a schema validator like **Zod**. Learn the controlled pattern first; it's what those libraries are optimising.
