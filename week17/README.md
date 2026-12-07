
# Debugging & Testing - Week 17

**Student:** Padagas  
**GitHub Username:** shanepadaShanePadagas/techxp-week1-18-activitiesgas  
**Activity:** Git Debugging and Testing  
**Tool Used:** PowerShell and Git

## Task 1 - Git Branch and Commit

Created a separate branch for the debugging activity.

```powershell
git checkout -b week17-debugging
```

Added and committed the project changes.

```powershell
git add .
git commit -m "Complete Week 17 debugging activity"
```

## Task 2 - Check Git Status

Checked the current status of the working directory.

```powershell
git status
```

This command helps identify modified, deleted, and untracked files.

## Task 3 - Review Commit History

Viewed the previous commits in the repository.

```powershell
git log --oneline
```

This helps track changes and identify which commit may have introduced an error.

## Task 4 - Git Bisect

Started Git Bisect to help locate a commit that introduced a bug.

```powershell
git bisect start
```

Mark the current commit as bad only if the bug is present:

```powershell
git bisect bad
```

Mark a known working commit as good:

```powershell
git bisect good <known-good-commit>
```

After Git checks out a commit, test the project. Mark that commit as either good or bad based on the actual test result.

## Task 5 - Finish Git Bisect

After identifying the problematic commit, return to the original branch.

```powershell
git bisect reset
```

Switch back to the main branch if needed.

```powershell
git checkout main
```

## Results and Reflection

In this activity, I learned how to use Git commands in PowerShell to manage branches, save changes, review commit history, and investigate possible bugs.

I also learned that Git Bisect helps identify which commit introduced a problem by checking previous versions of a project.

This activity improved my understanding of debugging, testing, and version control.

**GitHub Username:** ShanePadagas/techxp-week1-18-activities


