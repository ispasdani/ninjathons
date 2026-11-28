`transform` changes how an element is **drawn** (moved, turned, resized, slanted) without changing the space it takes up in the layout. Its neighbours don't move at all. That makes transforms perfect for hover effects, animations and playful layouts.

## The 2D functions

| Function | Does |
|---|---|
| `translate(x, y)`, `translateX(x)`, `translateY(y)` | moves it |
| `rotate(15deg)` | turns it clockwise (`turn`, `rad` also work) |
| `scale(1.2)`, `scale(x, y)` | resizes it (1 is normal size) |
| `skew(10deg)` | slants it |

```css
.badge { transform: rotate(-8deg); }
.card:hover { transform: translateY(-4px) scale(1.02); }
```

Percentages in `translate` are relative to the **element's own size**: `translateX(-100%)` moves it left by exactly its own width, whatever that is. That's the classic way to slide something off-screen.

## Order matters

Several functions in one `transform` are applied **right to left**, each in the coordinate system the previous ones produced:

```css
.a { transform: rotate(45deg) translateX(100px); } /* moves along the rotated axis: diagonally */
.b { transform: translateX(100px) rotate(45deg); } /* moves right, then spins in place */
```

If a transform does something unexpected, try swapping the order.

## The origin

Rotations and scaling happen around the **transform origin**, the centre by default. Change it with `transform-origin`:

```css
.door { transform-origin: left center; transform: rotateY(-30deg); }
.tooltip { transform-origin: bottom center; } /* grows out of its arrow */
```

## Individual properties

Modern CSS also has `translate`, `rotate` and `scale` as **separate properties**:

```css
.icon { rotate: 10deg; scale: 1.1; }
```

They're easier to change one at a time (a hover can change `scale` without repeating the rotation) and always apply in a fixed order: translate, then rotate, then scale.

## 3D

Transforms work in three dimensions too: `rotateX`, `rotateY`, `translateZ`. For depth to look real, the parent needs **perspective**:

```css
.scene { perspective: 800px; }
.card { transform: rotateY(25deg); }
```

Smaller values give more dramatic depth. 3D is fun for card flips and carousels; use it sparingly.

## Things to know

- Transforms don't affect layout, so a scaled-up element can overlap its neighbours.
- A transformed element creates a new **stacking context** and becomes the containing block for its `position: fixed` children, which occasionally surprises people.
- Transforms are cheap to animate, which is why the next lessons use them so much.
