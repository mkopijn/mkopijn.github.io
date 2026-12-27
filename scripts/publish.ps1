# Run only from the approved, freshly extracted Phase 09 package.
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
function Run-Git {
    & git @args
    if ($LASTEXITCODE -ne 0) { throw "Git command failed (exit $LASTEXITCODE)." }
}
$remote = 'https://github.com/mkopijn/mkopijn.github.io.git'
if (Test-Path .git) { throw 'Existing Git metadata found. Use a fresh Phase 09 extraction.' }
if (Test-Path private-content) { throw 'Private content found. Do not publish this folder.' }
if (Test-Path .env.local) { throw 'Local environment file found. Use a fresh extraction.' }
$refs = @(Run-Git ls-remote $remote)
if ($refs.Count -gt 0) { throw 'Repository is not empty. No files were pushed; review the remote first.' }
Run-Git init -b main
Run-Git add -- .github .gitignore .nvmrc .env.example .env.production index.html package.json package-lock.json vite.config.js eslint.config.js src public public-resume tests scripts README.md
$staged = @(Run-Git diff --cached --name-only)
if ($staged | Where-Object { $_ -match '(^|/)(private-content|\.env\.local|contact\.json|node_modules|dist)(/|$)' }) { throw 'Unexpected private or generated files staged.' }
Run-Git -c 'user.name=Mugesh Prithiv.J' -c 'user.email=164397908+mkopijn@users.noreply.github.com' commit -m 'Prepare portfolio for GitHub Pages'
Run-Git remote add origin $remote
Run-Git push -u origin main
Write-Host 'Source pushed. Enable GitHub Actions in repository Settings > Pages, then run the deployment workflow.'
