#!/usr/bin/env bash
# push-to-github.sh
# Usage:
#   ./push-to-github.sh <remote-url>
# Example:
#   ./push-to-github.sh https://github.com/cergardi/estetica.git
#
# This script initializes git (if needed), commits all files, and pushes to the provided remote.
# It will not store tokens. If you need to use a Personal Access Token, use the remote URL:
# https://<TOKEN>@github.com/USERNAME/REPO.git
set -e

REMOTE_URL="$1"
if [ -z "$REMOTE_URL" ]; then
  echo "Usage: $0 <remote-git-url>"
  exit 1
fi

if [ ! -d .git ]; then
  echo "Initializing git repository..."
  git init
fi

git add .
git commit -m "Full project: Angular frontend (Nerea Quero), microservices, CI, Render & Netlify config" || echo "No changes to commit"
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"
echo "Pushing to $REMOTE_URL (main)..."
git push -u origin main
echo "Done."
