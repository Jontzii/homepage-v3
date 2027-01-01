#!/bin/sh
# Release to production: fast-forward origin/prod to origin/main.
# Local branches and uncommitted changes are not touched.
# Usage: release-prod.sh [-y]   (-y skips the confirmation)
set -eu

yes=false
case "${1-}" in
  '') ;;
  -y) yes=true ;;
  *) echo "Usage: $0 [-y]" >&2 && exit 2 ;;
esac

git fetch origin main prod
main=$(git rev-parse origin/main)
prod=$(git rev-parse origin/prod)

if [ "$main" = "$prod" ]; then
  echo "Nothing to release: prod is already at main."
  exit 0
fi

if ! git merge-base --is-ancestor "$prod" "$main"; then
  echo "prod has commits that are not in main, so it can't be fast-forwarded." >&2
  exit 1
fi

echo "Commits to release:"
git --no-pager log --oneline "$prod..$main"
if "$yes"; then
  answer=y
else
  printf 'Release to production? [y/N] '
  read -r answer
fi
case "$answer" in
  y | Y) git push origin "$main:refs/heads/prod" ;;
  *) echo "Cancelled." && exit 1 ;;
esac
