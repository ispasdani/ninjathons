Mark up a tab widget with the ARIA roles and states assistive technology needs. (The scripting that switches tabs isn't part of this exercise; mark up the state with the **first tab selected**.)

## What to match

- A `<div role="tablist" aria-label="Plan details">` containing three `<button>`s, each with `role="tab"`, `type="button"`, an `id` and `aria-controls` pointing at its panel:
  - **Overview**: `id="tab-overview"`, `aria-controls="panel-overview"`, `aria-selected="true"`, no `tabindex` attribute.
  - **Pricing**: `id="tab-pricing"`, `aria-controls="panel-pricing"`, `aria-selected="false"`, `tabindex="-1"`.
  - **FAQ**: `id="tab-faq"`, `aria-controls="panel-faq"`, `aria-selected="false"`, `tabindex="-1"`.
- Three panels after the tablist, each a `<div role="tabpanel">` with `id` `panel-overview` / `panel-pricing` / `panel-faq`, `aria-labelledby` pointing back at its tab's `id`, and `tabindex="0"`. The Pricing and FAQ panels have the `hidden` attribute.
- Panel texts: **Everything in one place.**, **From 9 euros a month.**, **Cancel any time.** (each in a `<p>`).
