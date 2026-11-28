Give a set of buttons smooth state changes with transitions. (The checks look at the resting styles and the transition settings; try hovering in the preview to see the effect.)

## What to match

- `.btn`: **10px 18px** padding, no border, **8px** radius, background `#4f46e5`, white text, `cursor: pointer`, and a transition on **`background-color` over 200ms `ease`** and **`transform` over 150ms `ease-out`**.
- `.btn:hover`: background `#4338ca`, and `translateY(-2px)`.
- `.btn:active`: `translateY(0)`.
- `.btn.ghost`: transparent background, colour `#4f46e5`, a **1px solid** `#c7d2fe` border, and a transition on **`border-color` over 300ms `ease-in-out` with a 50ms delay**.
