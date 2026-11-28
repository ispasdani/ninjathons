Your repository on your computer is a complete copy of the project's history. A **remote** is another copy, usually on GitHub, that you synchronise with. Understanding exactly what each command moves avoids most of the confusing situations.

## Remotes and remote-tracking branches

```bash
git remote -v            # list remotes; "origin" is the default name
```

For each branch on the remote, your repository keeps a **remote-tracking branch** like `origin/main`: your last known picture of where `main` was on the remote. It only updates when you talk to the remote.

## fetch, pull, push

- **`git fetch`** downloads new commits from the remote and updates `origin/main`. It never touches your own branches or files. Always safe.
- **`git pull`** is `fetch` followed by integrating `origin/main` into your branch, by merging (default) or rebasing (`git pull --rebase`).
- **`git push`** uploads your commits and moves the remote's branch to match yours, **only if** that's a fast-forward: your branch must already contain everything on the remote branch.

## Ahead and behind

After a fetch, `git status` compares your branch with its upstream:

```
Your branch and 'origin/main' have diverged,
and have 1 and 3 different commits each, respectively.
```

- **Ahead by N**: N commits reachable from your branch that aren't on the remote. `push` will send them.
- **Behind by N**: N commits on the remote that you don't have. `pull` will bring them.
- **Both**: you've diverged. You need to integrate (merge or rebase) before you can push.

That's set arithmetic on the commit graph: commits reachable from one branch but not the other. The exercise computes exactly that.

## Upstream branches

`git push -u origin feature` pushes and sets `origin/feature` as the branch's **upstream**, so plain `git push` and `git pull` know where to go and `git status` can show ahead and behind.

## When push is rejected

"Updates were rejected because the remote contains work that you do not have" means you're behind. Fetch, integrate, then push again. **Don't** reach for `git push --force`: it moves the remote branch to your commit and throws away the commits you didn't have, which may be a teammate's work. If you've rebased your own feature branch and must force-push, use `git push --force-with-lease`, which refuses if the remote has changed since you last fetched.

## Habits

- `git fetch` often; it's free and tells you what's coming.
- Pull before starting work, and before pushing.
- Push your feature branch regularly, so your work isn't only on one laptop.
