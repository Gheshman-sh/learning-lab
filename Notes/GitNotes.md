# Creating and Pushing a New Git Repository

### 1. Initialize a Git Repository
```bash
git init
```
Creates a new local Git repository in the current directory by generating a hidden `.git` folder that stores version history and repository metadata.

---

### 2. Connect to a Remote Repository
```bash
git remote add origin <repository_url>
```
Adds a remote repository named `origin` and links your local repository to a GitHub repository.

Example:
```bash
git remote add origin https://github.com/username/my-project.git
```

---

### 3. Rename the Current Branch to `main`
```bash
git branch -M main
```
Renames the current branch to `main`. The `-M` flag forces the rename even if a branch named `main` already exists.

---

### 4. Stage All Changes
```bash
git add .
```
Adds all new, modified, and deleted files in the current directory to the staging area, preparing them for the next commit.

---

### 5. Create a Commit
```bash
git commit -m "Your commit message here!"
```
Creates a snapshot of the staged changes and saves it to the repository's history with a descriptive commit message.

Example:
```bash
git commit -m "Add library management system project"
```

---

### 6. Check Repository Status
```bash
git status
```
Displays the current state of the repository, including:
- Modified files
- Staged files
- Untracked files
- Current branch information

---

### 7. Push Changes to GitHub
```bash
git push -u origin main
```
Uploads commits from the local `main` branch to the remote repository named `origin`.

The `-u` (`--set-upstream`) flag establishes a tracking relationship, allowing future pushes to be done simply with:

```bash
git push
```

---

### 8. Clone an Existing Repository
```bash
git clone <repository_url>
```
Creates a local copy of an existing remote repository, including its files, commit history, branches, and remote configuration.

Example:
```bash
git clone https://github.com/username/my-project.git
```

---

### 9. Pull Changes from a Remote Repository
```bash
git pull origin main
```
Fetches the latest commits from the `main` branch of the remote repository named `origin` and automatically merges them into the current local branch.

---

### 10. Create a New Branch
```bash
git branch <branch_name>
```
Creates a new branch without switching to it. Branches allow you to work on features, fixes, or experiments independently from the main codebase.

Example:
```bash
git branch feature-login
```

---

### 11. Switch to a Branch
```bash
git switch <branch_name>
```
Changes the current working branch to the specified branch, allowing you to work on its files and commit history.

Example:
```bash
git switch feature-login
```

---

### 12. Merge Branches
```bash
git merge <branch_name>
```
Integrates the changes from the specified branch into the currently checked-out branch.

Example:
```bash
git switch main
git merge feature-login
```

This command merges the `feature-login` branch into `main`.

---