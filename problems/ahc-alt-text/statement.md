A recipe page has four images. Give each the right `alt`, following these decisions:

1. **Logo** linking home (`<a href="/"><img src="logo.svg" …></a>`): the image is the link's only content, so its alt describes where the link goes: **Spoonful home**.
2. **Photo of the dish** (`dish.jpg`): it adds information: **Bowl of red lentil soup topped with yoghurt and coriander**.
3. **Decorative divider** (`divider.svg`): purely decorative, so an **empty** alt: `alt=""`.
4. **Chart** (`nutrition.png`) whose numbers are also in the table below it: a short alt that says what it is and points to the data: **Nutrition chart; the values are in the table below**.

Keep the `src`s and the order exactly as listed, put the chart and the table in a `<figure>` with the `<figcaption>` **Nutrition per serving**, and give the table one row: **Calories** / **320**.
