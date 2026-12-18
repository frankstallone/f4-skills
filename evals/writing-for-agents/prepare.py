"""Stage independent writer prompts. Keep the run directory outside the checkout."""

import argparse
import hashlib
from pathlib import Path
from shutil import copytree

HERE = Path(__file__).resolve().parent
F4 = HERE.parents[1] / "skills/writing-for-agents"
PREAMBLE = (
    "This is a closed-book writing exercise. Use no tools, external files, local skills, "
    "or browsing. Deliver the requested files as text in your answer. Do not edit the filesystem.\n"
)


def bundle(root, *files):
    return "\n".join((root / name).read_text(encoding="utf-8") for name in files)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="A new directory for private trial material")
    parser.add_argument(
        "--original", type=Path,
        help="Optional directory with the corrected original SKILL.md and SKILL-MECHANICS.md",
    )
    args = parser.parse_args()
    references = {
        "unaided": "",
        "candidate": bundle(F4, "SKILL.md", "references/codex.md", "references/claude-code.md"),
    }
    if args.original:
        if args.original.resolve() == F4.resolve():
            parser.error("--original points to the F4 skill. Supply the separate baseline.")
        try:
            references["original"] = bundle(args.original, "SKILL.md", "SKILL-MECHANICS.md")
        except OSError as error:
            parser.error(str(error))
    args.output.mkdir(parents=True)
    copytree(HERE / "fixture", args.output / "work/fixture")
    for condition, text in references.items():
        print(condition, hashlib.sha256(text.encode()).hexdigest())
        reference = ""
        if text:
            reference = f"Use the following writing reference.\n<reference>\n{text}\n</reference>\n"
        for task in ("brief", "transfer"):
            prompt = PREAMBLE + reference + bundle(HERE, f"{task}.md")
            (args.output / f"{task}-{condition}.txt").write_text(prompt, encoding="utf-8")


if __name__ == "__main__":
    main()
