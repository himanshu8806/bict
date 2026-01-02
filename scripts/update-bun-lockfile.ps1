Param()

Write-Host "Running bun install inside Docker to update bun.lockb"

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  Write-Error "Docker is not installed or not in PATH. Install Docker or run bun install locally.";
  exit 1
}

$pwdPath = (Resolve-Path .).Path

docker run --rm -v "${pwdPath}:/app" -w /app oven/bun:latest bun install

if ($LASTEXITCODE -ne 0) {
  Write-Error "bun install failed inside container.";
  exit $LASTEXITCODE
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Docker step completed. git not found in PATH; please commit bun.lockb manually.";
  exit 0
}

git add bun.lockb
if (-not (git diff --cached --quiet)) {
  git commit -m "chore: update bun.lockb"
  git push
  Write-Host "Updated bun.lockb committed and pushed."
} else {
  Write-Host "No changes to bun.lockb."
}
