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