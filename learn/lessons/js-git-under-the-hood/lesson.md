You've used `git add`, `commit` and `push` since the start. To use Git confidently, especially when something goes wrong, it helps to know what it's actually storing.

## Commits are snapshots in a graph

A commit is a **snapshot** of every tracked file, plus a message, an author, a time, and the ID of its **parent** commit (or parents). The ID is a hash of all of that, so changing anything about a commit (even its message) produces a different commit.

Because each commit points to its parent, history is a **graph**:

```
a1 ← b2 ← c3 ← m4
       ↖ f1 ↙
```

- A normal commit has one parent.
- A **merge commit** has two.
- The very first commit has none.

## Branches are just labels

A branch is a tiny file containing one commit ID: "main is at m4". Committing on a branch creates a new commit whose parent is the branch's commit, then moves the label forward. Creating a branch is instant because it copies nothing.

**HEAD** is the label for "where you are now": usually it points at a branch, and checking out a branch moves HEAD.

## What commands do to the graph

- **`git log`** follows parent links back from HEAD and lists every commit it can reach (newest first). `git log --oneline --graph --all` draws the graph; try it on any project.
- **`git merge feature`** creates a new commit with two parents: the tip of your branch and the tip of `feature`. If your branch hasn't moved since `feature` split off, Git just moves the label forward instead (a **fast-forward**).
- **`git rebase main`** replays your commits on top of `main` as **new** commits with new IDs, then moves your branch label to the last one. History looks linear, but the old commits are replaced.

## Changing history

- **`git commit --amend`** replaces the last commit with a new one.
- **`git rebase -i`** lets you reorder, squash and edit several commits.
- **`git reset`** moves the branch label to another commit.

These all create new commits or move labels; the old commits still exist for a while, and **`git reflog`** lists where HEAD has been, which rescues almost any "I lost my work" moment.

**The golden rule:** don't rewrite commits you've already pushed to a branch other people use. Their copies still have the old commits, and the histories will diverge.

## Small, focused commits

Since commits are the units you can inspect, revert and cherry-pick, make each one a single logical change with a message saying **why**. Future you, searching the log for when a bug appeared, will be grateful.
