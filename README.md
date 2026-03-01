# prepr-demo-risky-pr

> A demo repository for [PrePr](https://github.com/abhirajthealmighty/PrePr) — PR Risk Analyzer.

## Try PrePr in action

This repo is intentionally set up with a risky PR ready to trigger.

### Step 1 — Fork this repo

Click **Fork** at the top right.

### Step 2 — Clone your fork

```bash
git clone https://github.com/YOUR_USERNAME/prepr-demo-risky-pr
cd prepr-demo-risky-pr
```

### Step 3 — Create the risky branch

```bash
git checkout -b demo/risky-changes
```

### Step 4 — Make changes

The `src/auth/loginService.js` file contains intentional issues:
- Auth file modification (HIGH risk)
- `console.log` debug statements
- `debugger` statement
- TODO/FIXME comments
- No test files

```bash
# Make any small change to trigger the diff
echo "// updated" >> src/auth/loginService.js
git add .
git commit -m "update auth logic"
git push origin demo/risky-changes
```

### Step 5 — Open a PR

Open a PR from `demo/risky-changes` → `main`.

PrePr runs automatically and posts:

```
🔍 PrePr Risk Report

Score: 35/100
Merge Risk: 🚫 HIGH

🔴 High: Risky file modified (auth)
🟡 Medium: No tests updated
🟢 Low: Debug artifacts detected
```

---

## How PrePr works

PrePr analyzes the git diff of every PR and produces a risk score.

[Learn more →](https://github.com/abhirajthealmighty/PrePr)