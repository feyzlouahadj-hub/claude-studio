#!/usr/bin/env bash
# Installs the studio into ~/.claude (or $CLAUDE_HOME): global CLAUDE.md,
# skills, subagents and knowledge base. Idempotent. Backs up everything it
# would overwrite first, and never touches other skills, settings, plugins
# or projects.
#
#   bash install.sh            # install or update
#   bash install.sh --dry-run  # show what would change
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest="${CLAUDE_HOME:-$HOME/.claude}"
dry=0
[[ "${1:-}" == "--dry-run" ]] && dry=1

targets=("CLAUDE.md" "knowledge")
for d in "$src"/skills/*/; do targets+=("skills/$(basename "$d")"); done
for f in "$src"/agents/*.md; do targets+=("agents/$(basename "$f")"); done

existing=()
for t in "${targets[@]}"; do [[ -e "$dest/$t" ]] && existing+=("$t"); done

if ((dry)); then
  printf 'Would install into %s:\n' "$dest"
  printf '  %s\n' "${targets[@]}"
  ((${#existing[@]})) && printf 'Would back up first:\n' && printf '  %s\n' "${existing[@]}"
  exit 0
fi

mkdir -p "$dest/skills" "$dest/agents" "$dest/backups"
if ((${#existing[@]})); then
  backup="$dest/backups/studio-$(date -u +%Y%m%dT%H%M%SZ).tar.gz"
  tar -czf "$backup" -C "$dest" "${existing[@]}"
  echo "Backup: $backup"
fi

# A user CLAUDE.md that the studio did not write is kept, and the studio's
# instructions are imported from a separate file instead of replacing it.
if [[ -f "$dest/CLAUDE.md" ]] && ! grep -q "claude-studio" "$dest/CLAUDE.md"; then
  cp "$src/CLAUDE.md" "$dest/STUDIO.md"
  grep -q "@STUDIO.md" "$dest/CLAUDE.md" || printf '\n@STUDIO.md\n' >>"$dest/CLAUDE.md"
  echo "Kept existing CLAUDE.md; studio instructions imported from STUDIO.md"
else
  cp "$src/CLAUDE.md" "$dest/CLAUDE.md"
fi

for t in "${targets[@]}"; do
  [[ "$t" == "CLAUDE.md" ]] && continue
  rm -rf "${dest:?}/$t"
  cp -R "$src/$t" "$dest/$t"
done
echo "Installed ${#targets[@]} items into $dest"
