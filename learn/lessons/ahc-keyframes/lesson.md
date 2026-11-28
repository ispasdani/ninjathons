Transitions animate between two states when something changes. **Keyframe animations** run on their own, can have many steps, can loop, and start without any trigger.

## Defining and using an animation

```css
@keyframes bounce {
  0%   { transform: translateY(0); }
  40%  { transform: translateY(-20px); }
  60%  { transform: translateY(-10px); }
  100% { transform: translateY(0); }
}

.ball {
  animation: bounce 900ms ease-in-out infinite;
}
```

`from` and `to` are shorthand for `0%` and `100%`. Any property you leave out of a keyframe is interpolated from the ones around it.

## The animation properties

| Property | Example | Does |
|---|---|---|
| `animation-name` | `bounce` | which `@keyframes` |
| `animation-duration` | `900ms` | one cycle's length |
| `animation-timing-function` | `ease-in-out` | easing within each step |
| `animation-delay` | `200ms` | wait before starting |
| `animation-iteration-count` | `3`, `infinite` | how many cycles |
| `animation-direction` | `alternate` | play forwards, then backwards |
| `animation-fill-mode` | `both` | keep the first/last keyframe's styles before/after running |
| `animation-play-state` | `paused` | pause and resume |

The shorthand takes them in almost any order: `animation: pulse 1.5s ease-in-out infinite alternate;`. The first time value is the duration and the second the delay.

## Fill mode, demystified

By default an element shows its normal styles before an animation starts (during the delay) and after it ends. For an entrance animation that starts at `opacity: 0`, that means a flash of the element before it fades in. `animation-fill-mode: both` (or `backwards`) applies the first keyframe during the delay, and `forwards` keeps the last keyframe when it ends.

## Staggering

To make items arrive one after another, give them the same animation with increasing delays:

```css
.item { animation: rise 500ms ease-out both; }
.item:nth-child(2) { animation-delay: 80ms; }
.item:nth-child(3) { animation-delay: 160ms; }
```

Or set `--i` on each item in the HTML and write `animation-delay: calc(var(--i) * 80ms)`.

## Transition or animation?

- **Transition**: a change between two states, triggered by something (hover, a class).
- **Animation**: runs by itself, loops, or needs more than two steps: spinners, attention pulses, entrance sequences.

## Loading indicators

A spinner is a classic use. Give its container `role="status"` and visible or visually hidden text like "Loading…", so screen reader users get the message too; the spinning circle alone means nothing to them.
