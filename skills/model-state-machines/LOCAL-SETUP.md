# Set up a local formal check

Start with one workflow in the repository the user named. Choose a named
property tied to an acceptance criterion from the audit, such as a saved draft
surviving a second writer. Read the existing test layout, lockfile, task
commands, and agent guidance before choosing paths or a launcher.

1. **Put the model beside the tests.** Use the existing formal-test directory,
   or add a small sibling under the test tree, such as `tests/formal/`.
   Include the TLA+ module and two finite configurations that check the same
   named property. Make one configuration exercise a known-good design. Make
   the other reproduce a specific defect by changing a behavior assumption
   or disabling a guard. Keep the property and meaningful input bounds fixed.
   If current code admits the defect, label the good design as proposed.
2. **Record both expectations.** Associate each model/config pair with its
   expected result. For example, if `SavedDraftsRetained` says that every
   saved draft still owns its record, the guarded case expects exit 0 and JSON
   status `ok`. The overwrite case expects exit 12, status `invariant`, and
   name `SavedDraftsRetained`. Use the pinned version’s exit code and status
   for the kind of property under test.
3. **Expose one formal command.** Use the repo’s task runner and runtime to
   launch the pinned EveryState command from the skill. Adapt the launcher
   to its package manager or use a version-pinned local binary if available.
   Resolve model and config paths from the checkout. Compare the process exit
   code, parsed JSON status, and exact violated property name for each case.
   Require both cases to run. Fail the command on an unexpected pass, a different
   property, malformed output, setup error, timeout, or incomplete run. Return
   zero only when both expectations match. This gives future CI the same
   noninteractive command a contributor runs locally.
4. **Pair the model with a regression.** In the ordinary test suite, exercise
   the production entry point or source function that owns the transition.
   Replay the decisive events and assert the same acceptance criterion. For
   example, initialize both drafts before either save, save A then B, and read
   back both records. Run the regression through the repo’s normal test command.
   If it exposes a current defect, report the failing assertion. A production
   fix requires separate authorization.
5. **Verify discovery and failure handling.** Keep formal checks separate from
   ordinary tests. Add a short pointer in existing agent guidance naming the
   workflow changes that warrant a formal run, the model path, and the local
   command. Run that command from the repository root. In a disposable copy,
   change only the expected property name and verify the command exits nonzero.
   Report the normal and formal commands, both outcomes, and the negative
   control’s event trace.

QMD pairs each configuration with an expected checker outcome. See its
[runner](https://github.com/tobi/qmd/blob/main/scripts/check-formal.ts) and
[expectations](https://github.com/tobi/qmd/blob/main/test/formal/expectations.json).
