#!/bin/sh
# Usage: sh prepare.sh NEW_RUN_DIRECTORY [--skill]
set -eu
root=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
out=${1:?Pass a new run directory}
case ${2:-} in ''|--skill) ;; *) exit 2 ;; esac
mkdir "$out"
for stack in vanilla react; do
  mkdir "$out/$stack"
  cp "$root"/fixtures/shared/* "$root/fixtures/$stack/"* "$out/$stack/"
  ln -s "$root/node_modules" "$out/$stack/node_modules"
done
cp "$root/TASK.md" "$out/TASK.md"
if [ "${2:-}" = --skill ]; then
  mkdir -p "$out/.agents/skills"
  cp -R "$root/candidate/f4-design-engineering" "$out/.agents/skills/"
fi
