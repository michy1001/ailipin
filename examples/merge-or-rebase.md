# What is the difference between git merge and git rebase?

## Without ailipin (745 tokens)

Both bring changes from one branch into another. **Merge** joins the two histories together, while **rebase** rewrites your commits so they sit on top of the other branch.

Say you branched `feature` off `main`, and both have moved on:

```
A---B---C  main
     \
      D---E  feature
```

**Merge** (`git switch main && git merge feature`) creates a new commit with two parents. Existing commits are untouched:

```
A---B---C---M  main
     \     /
      D---E  feature
```

**Rebase** (`git switch feature && git rebase main`) replays your commits on top of `main`. `D'` and `E'` are new commits with new hashes:

```
A---B---C  main
         \
          D'---E'  feature
```

| | Merge | Rebase |
|---|---|---|
| History | Preserves what actually happened, including branching | Linear, as if the work was done in sequence |
| Existing commits | Unchanged | Rewritten with new hashes |
| Conflicts | Resolved once, in the merge commit | May need resolving for each replayed commit |
| Safe on shared branches | Yes | Risky, and usually needs a force push |

If `main` has no new commits since you branched, `git merge` just moves the pointer forward (a "fast-forward") with no merge commit. Use `--no-ff` to force one.

**When to use which**
- **Rebase** to update your own local or private feature branch with the latest `main`, or to clean up commits before review (`git rebase -i`).
- **Merge** to integrate finished work into a shared branch, or whenever others are working on the same branch.

**The main rule:** don't rebase commits that other people may have based work on. Their copies will diverge from yours, leading to duplicate commits and confusing conflicts. If you rebase a branch you've already pushed, use `git push --force-with-lease` rather than `--force`, as it helps avoid overwriting someone else's pushed work.

If something goes wrong partway through, `git merge --abort` or `git rebase --abort` takes you back to where you started. After a completed rebase, you can usually find the old commits with `git reflog`.

A common workflow combines the two: rebase your feature branch onto `main` to keep it current, then merge it into `main` when it's done.

## With ailipin (301 tokens)

Both bring changes from one branch into another. They differ in what happens to history.

- **Merge:** joins two branches, usually with a merge commit. Existing commits do not change. History shows the branches.
- **Rebase:** replays your commits on top of another branch. They get new hashes. History is a straight line.

```
Start:   A---B---C  main
              \
               D---E  feature

Merge main into feature:
         A---B---C  main
              \   \
               D---E---M  feature

Rebase feature onto main:
         A---B---C---D'---E'  feature
```

```bash
# Run one of these while on feature
git merge main
git rebase main
```

When to use:

1. **Rebase:** clean up your own local commits before sharing.
2. **Merge:** combine shared branches, or keep the true history.

Do not rebase commits that other people have based work on. It rewrites history, so their copies will no longer match yours.
