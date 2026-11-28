The final project of the React course is a **Kanban board**: columns such as To do, Doing, Review and Done, with cards that move between them. It's a realistic app that uses nearly everything from this course.

## Part 1: the board logic (checked)

The exercise checks the board's rules through a sequence of operations: adding cards, moving them between and within columns at specific positions, enforcing **work-in-progress limits** (a column like "Doing" may hold at most N cards), deleting, and showing the board. Write it as a reducer; the UI will dispatch the same operations.

## Part 2: the app

1. **State**: the board in a reducer, provided through context so every column and card can dispatch.
2. **Components**: `Board` → `Column` → `Card`, with a form to add cards to a column and a button to delete them.
3. **Drag and drop** with a library such as **dnd-kit**, which handles mouse, touch and keyboard dragging, and accessibility announcements. Its events give you "card X dropped in column Y at index Z", which you dispatch as a move.
4. **WIP limits**: show "2/3" in the column header, and refuse drops into a full column with a visible message.
5. **Persistence**: save to `localStorage` with your `useLocalStorage` hook from the custom hooks lesson.

## Accessibility

Drag and drop must not be the only way to move cards. Give every card a menu or buttons ("Move to Review", "Move up") that dispatch the same actions. dnd-kit's keyboard sensor helps too: Space to pick up, arrows to move, Space to drop.

## Tests

- The reducer, thoroughly: it's pure, so this is quick.
- A column: adding a card through the form shows it.
- A full column shows its limit and refuses a move.

## Stretch goals

- Card details in a dialog (title, description, due date, labels), opened by clicking a card.
- Filter by label or search, with the filter in the URL.
- Undo the last move with the history reducer from the reducers lesson.

## You've finished React

You can now build real React applications: components and JSX, state and effects, forms, routing, data fetching, context and reducers, testing and performance. Next, the back end: Databases and NodeJS, where you'll build the servers your React apps talk to.
