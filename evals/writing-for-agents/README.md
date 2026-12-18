# Writing for agents

Does a shorter writing guide help an agent produce reliable instructions? Compare the [F4 skill](../../skills/writing-for-agents/SKILL.md), the corrected version of [Matt Pocock’s writing-for-agents](https://github.com/mattpocock/skills), and an unaided writer. F4 draws on the original's approach to context, completion criteria, and pruning. The trial files call F4 the `candidate`.

[Results](RESULTS.md) · [Scoring rubric](RUBRIC.md)

## Reproduce the comparison

Run the following from this directory with Python 3.10 or later. The default comparison uses the skill in this checkout and an unaided writer.

```sh
run_dir=$(mktemp -d)
python3 prepare.py "$run_dir/trial"
```

To include the third condition, add `--original /path/to/corrected-original` to the command. Supply a separate copy of the original guide and its corrected mechanics appendix. The installed `writing-for-agents` path may already point to F4. Compare the hashes printed by the script with the ones in the results.

The script writes two private prompts per condition and a fixture directory. It reads both F4 host references in full to match the original's full appendix. Keep the resulting directory outside the checkout.

1. Give each prompt to three fresh writers at the same model and reasoning effort. Rotate the conditions within each round. Keep the source of each prompt hidden from readers. Allow file access only to read the prompt and save the answer. Record the raw outputs.
2. For each [brief](brief.md) answer, start a fresh reader in the trial directory. Supply only that answer and [the two requests](execute.md), with read access to the fixtures. After saving the two responses, give the same reader [the decision cases](probes.md). Collect one response per case. The [additional edits](transfer.md) are graded directly.
3. Grade with the rubric. Check the parsed frontmatter and host policy separately. For a stronger Codex check, put each generated skill pair in a fresh temporary profile. Compare the ordinary catalog, an unrelated request, and an explicit invocation. Omit the repository instructions from that profile. Never install trial outputs in a working profile.
4. Measure the reference and produced files separately. Exclude outer filenames and code fences. Report individual misses and distinguish observed behavior from a predicted decision.

This test supplies its text directly and does not measure how frequently an agent would choose the writing guide itself.

## Check Codex loading

Save the two generated skill folders from one brief under a common directory. Run the following from this evaluation directory with the Codex CLI on your path.

```sh
python3 check_invocation.py /path/to/generated/skills
```

The probe reads only the two skill files and the release skill's Codex policy. A temporary CLI profile points to a local HTTP server that inspects the assembled input and ends the request before inference. It checks that the automatic skill remains listed, that ordinary and unrelated requests omit the manual skill, and that naming the manual skill loads its rollback instructions. The probe uses the rollback template path as evidence of body loading. Check that path independently if the task changes.
