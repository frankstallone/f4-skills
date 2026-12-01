#!/bin/sh
set -eu

repo_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
shared_dir="$HOME/.agents/skills"
claude_dir="$HOME/.claude/skills"

link_skill() {
  target=$1
  link=$2
  if [ -L "$link" ] && [ "$(readlink "$link")" = "$target" ]; then
    return
  fi
  if [ -L "$link" ] || [ -e "$link" ]; then
    echo "An entry already exists at $link. Inspect it before linking to $target." >&2
    exit 1
  fi
  ln -s "$target" "$link"
}

mkdir -p "$shared_dir" "$claude_dir"
for skill in "$repo_dir"/skills/*; do
  [ -f "$skill/SKILL.md" ] || continue
  name=${skill##*/}
  link_skill "$skill" "$shared_dir/$name"
  link_skill "$shared_dir/$name" "$claude_dir/$name"
done
