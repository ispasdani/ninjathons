Not every answer is typed. When people choose from a set of options, the control you pick decides how easy it is to answer and what the server receives.

## Radio buttons: exactly one

```html
<fieldset>
  <legend>Delivery</legend>
  <input type="radio" id="std" name="delivery" value="standard" checked>
  <label for="std">Standard (3–5 days)</label>
  <input type="radio" id="exp" name="delivery" value="express">
  <label for="exp">Express (next day)</label>
</fieldset>
```

- Radios with the **same `name`** form a group; choosing one un-chooses the others.
- The form sends the chosen radio's **`value`** (`delivery=express`), not its label.
- `checked` picks a default. A sensible default saves effort, but don't preselect something people should actively agree to.

## Checkboxes: any number

Checkboxes are independent yes/no choices. Several can share a `name`, and every ticked one is sent: `toppings=olives&toppings=chilli`. A single checkbox on its own ("Remember me") sends its value only when ticked, and nothing at all otherwise.

## Select: one from a long list

```html
<label for="country">Country</label>
<select id="country" name="country">
  <option value="">Choose…</option>
  <optgroup label="Europe">
    <option value="pt">Portugal</option>
    <option value="ro">Romania</option>
  </optgroup>
</select>
```

`<optgroup>` groups options under a heading. `multiple` allows several choices, but it's awkward to use (Ctrl-click), so checkboxes are usually better.

## Which control?

| Situation | Use |
|---|---|
| one choice from 2 to 5 options | radio buttons, all visible at once |
| one choice from many | `<select>` |
| any number of choices | checkboxes |
| a single yes/no | one checkbox |
| a number in a range | `<input type="range">` or `type="number"` |
| a date | `<input type="date">` |

## Fieldset and legend

`<fieldset>` groups related controls, and its `<legend>` names the group. For radios and checkboxes this matters: a screen reader announces "Delivery, Standard (3–5 days), radio button, 1 of 2", and without the legend people hear the option but not the question.

## Other handy controls

- `<input type="range" min="0" max="10">`: a slider.
- `<input type="color">`: a colour picker.
- `<input type="file" accept="image/*">`: a file upload (the form needs `method="post"` and `enctype="multipart/form-data"`).
- `<datalist>`: suggestions for a text field that still allows free typing.
