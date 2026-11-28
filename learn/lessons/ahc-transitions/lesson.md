When a style changes (on hover, on focus, when a class is added) it normally snaps instantly. A **transition** animates the change over time instead.

```css
.button {
  background-color: #4f46e5;
  transition: background-color 200ms ease;
}
.button:hover {
  background-color: #4338ca;
}
```

Put the transition on the element's **normal** state, not on `:hover`, so it animates both ways: into the hover state and back out.

## The four parts

```css
transition: <property> <duration> <timing-function> <delay>;
```

| Part | Example | Notes |
|---|---|---|
| `transition-property` | `transform` | which property animates |
| `transition-duration` | `200ms` | how long |
| `transition-timing-function` | `ease-out` | how speed changes along the way |
| `transition-delay` | `50ms` | wait before starting |

Several transitions are separated by commas, each with its own timing:

```css
transition: background-color 200ms ease, transform 150ms ease-out;
```

## Avoid `transition: all`

`all` animates every property that changes, including ones you didn't mean to (a layout change becomes a slow slide) and ones that are expensive to animate. List the properties you actually want.

## Easing

Real objects speed up and slow down; constant speed looks mechanical.

- `ease-out` (fast, then slowing down): things **entering** or responding to the user. Feels responsive.
- `ease-in` (slow, then fast): things **leaving**.
- `ease-in-out`: things moving from one place to another on screen.
- `linear`: only for constant motion like spinners or progress.
- `cubic-bezier(…)`: your own curve; DevTools has an editor for it.

## Durations

Interface motion should be quick: **100–300ms** for most interactions. Longer feels sluggish because people wait for it. Bigger movements across more of the screen can take a bit longer.

## What can be transitioned

Properties with values in between: colours, lengths, opacity, transforms. Not `display`, or anything that jumps between keywords. (Newer browsers can transition `display` with `transition-behavior: allow-discrete`, but fading with `opacity` is still the usual pattern.)

## Tie it to state

Transitions work best for **state changes**: hover, focus, open and closed, selected. Toggle a class with JavaScript (`menu.classList.toggle("open")`) and let CSS handle the animation; the script stays simple and the motion stays in the stylesheet.
