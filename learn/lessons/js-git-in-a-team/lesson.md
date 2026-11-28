Working alone, Git is a safety net. Working with others, it's how changes get proposed, reviewed and combined without people overwriting each other.

## The feature-branch workflow

1. Update main: `git switch main && git pull`.
2. Branch: `git switch -c fix-login-redirect`.
3. Commit small, focused changes.
4. Push the branch and open a **pull request** (PR) on GitHub.
5. Teammates **review**: they comment, you push more commits to the same branch, and the PR updates.
6. Once approved (and the automated checks pass), it's merged into main, and the branch is deleted.

`main` stays working at all times; unfinished work lives on branches.

## Writing a good pull request

- A title that says what changes, and a description of **why**, how you tested it, and screenshots for anything visual.
- Keep it small. A 100-line PR gets a careful review; a 3,000-line one gets a skim.
- Review your own diff before asking anyone else to.

## Reviewing

Ask questions rather than issue orders, explain the reason behind suggestions, and separate "must fix" from "nice to have". The goal is better code and a shared understanding, not winning.

## How merging works: the merge base

To merge two branches, Git first finds their **merge base**: the best common ancestor, where the branches split. It then compares each branch against that base:

- a part changed on only one side takes that side's version;
- a part changed on **both** sides in different ways is a **conflict**.

Usually there's one obvious merge base. With criss-crossing merges there can be several, and Git combines them. The exercise has you find merge bases in a commit graph.

## Resolving conflicts

```
<<<<<<< HEAD
const timeout = 5000;
=======
const timeout = 10000;
>>>>>>> feature
```

Edit the file to what it **should** be (which might be neither version), remove the markers, `git add` the file and finish the merge (`git commit`) or rebase (`git rebase --continue`). Then run the tests: a merge without textual conflicts can still be broken.

Conflicts are normal, not failures. Pulling main into your branch often keeps them small.

## Merge or rebase?

- **Merging** keeps history exactly as it happened, with merge commits.
- **Rebasing** your branch onto main before merging gives a straight line that's easier to read, but rewrites your commits (fine for your own unshared branch).
- **Squash merging** turns a whole PR into one commit on main.

Teams pick a convention; follow your team's. What matters is that main's history is understandable.
