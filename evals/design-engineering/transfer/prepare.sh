#!/bin/sh
set -eu
root=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd -P)
out=${1:?new run directory required}
case ${2:-} in ''|--skill) ;; *) exit 2 ;; esac
mkdir "$out"
cp "$root"/fixture/* "$root/TASK.md" "$out/"
ln -s "$root/../node_modules" "$out/node_modules"
if [ "${2:-}" = --skill ]; then
  mkdir -p "$out/.agents/skills"
  cp -R "$root/../candidate/f4-design-engineering" "$out/.agents/skills/"
fi
