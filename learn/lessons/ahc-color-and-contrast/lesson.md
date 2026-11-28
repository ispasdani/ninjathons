Light grey text on white looks elegant in a design tool and is unreadable for many people: anyone with low vision, older eyes, or a phone in sunlight. **Contrast** measures how distinct text is from its background, and WCAG sets minimums.

## The thresholds

| Level | Normal text | Large text (24px+, or 18.66px+ bold) |
|---|---|---|
| AA | **4.5 : 1** | 3 : 1 |
| AAA | 7 : 1 | 4.5 : 1 |

Interface parts that people need to see (input borders, icons that carry meaning, focus indicators) need **3 : 1** against what's next to them.

Ratios run from 1:1 (identical colours) to 21:1 (black on white). Some useful reference points on white: `#767676` is just above 4.5:1, the lightest grey that passes AA; `#999999` is about 2.8:1 and fails.

## How the ratio is calculated

Contrast is based on **relative luminance**: how bright a colour looks to the human eye.

1. Convert each channel to 0–1 and **linearise** it (undo the gamma curve screens use): `c ≤ 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055)^2.4`.
2. Weight the channels by how sensitive our eyes are to each: `L = 0.2126 R + 0.7152 G + 0.0722 B`. Green counts most, blue least.
3. Ratio = `(lighter L + 0.05) / (darker L + 0.05)`.

That's why pure blue (`#0000ff`) on black is hard to read (blue contributes little luminance) while yellow on black is very legible. You'll implement this in the exercise.

## Checking contrast

- DevTools shows the contrast ratio in the colour picker when you inspect text, with AA and AAA ticks.
- Online checkers and design-tool plugins do the same.
- Check every state: hover, focus, disabled, placeholder text, text over images.

## Never rely on colour alone

About 1 in 12 men and 1 in 200 women have some form of colour blindness, most often difficulty telling red from green. So colour must never be the **only** way information is conveyed:

- Form errors: a red border **and** an error message (and maybe an icon).
- Links in body text: underlined, not just a different colour.
- Charts: different patterns or direct labels, not just a legend of colours.
- Status: "Paid ✓" and "Overdue !" rather than green and red dots.

Simulate colour blindness in DevTools (Rendering tab, "Emulate vision deficiencies") to see what your design looks like.

## Dark mode

Pure white on pure black can feel harsh; slightly off-white on very dark grey is easier on the eyes. Check contrast in both themes: colours that pass in light mode often fail in dark.
