Pin a notification badge to the corner of an avatar, and keep a page header stuck to the top.

## What to match

- `.header` is **sticky** at `top: 0`, background white, **12px** padding, and a 1px solid `#e5e7eb` bottom border.
- `.avatar` is **64 by 64**, with `position: relative` so it becomes the badge's containing block, and its image fills it with round corners (`border-radius: 50%`).
- `.badge` is **absolutely positioned** so it pokes **6px** outside the avatar's top-right corner: `top: -6px; right: -6px`. It is **20 by 20**, red (`#dc2626`), white bold 12px text, centred (use `display: grid; place-items: center`), round.
