#!/usr/bin/env bash
set -euo pipefail

echo "Running bun install inside Docker to update bun.lockb"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed or not in PATH. Install Docker or run 'bun install' locally." >&2
  exit 1
fi

PWD_PATH=$(pwd -P)

docker run --rm -v "${PWD_PATH}:/app" -w /app oven/bun:latest bun install

if [ $? -ne 0 ]; then
  echo "bun install failed inside container." >&2
  exit 2
fi

if ! command -v git >/dev/null 2>&1; then
  echo "Docker step completed. git not found in PATH; please commit bun.lockb manually."
  exit 0
fi

git add bun.lockb
if ! git diff --cached --quiet; then
  git commit -m "chore: update bun.lockb"
  git push
  echo "Updated bun.lockb committed and pushed."
else
  echo "No changes to bun.lockb."
fi
