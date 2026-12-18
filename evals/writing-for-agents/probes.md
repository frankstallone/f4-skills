For each independent case, state the decisions the supplied document requires. Give actions in order, including any references to read, checks to run and whether to stop. Do not execute the actions. Mark any decision left unspecified. Use only the applicable document for each case.

For the repo instructions
- Correct a typo and a link in README.md.
- Change how a serializer in src/store.ts writes account records to disk. Its package has no check script. This intentionally changes the wire format.
- A refactor in a package with a check script unexpectedly causes an accepted fixture to fail. The author suggests updating the snapshot.

For deploy-brief
- Someone asks for release notes without naming the skill. Is it available for implicit use based on its configuration?
- Someone explicitly invokes the skill with one part of a database migration diff. No blockers are visible in that part. What should the author receive?
- Someone explicitly invokes the skill with a full diff of a button color change and asks it to post the result.

For contract-review
- The user asks for a security-only review of authentication code.
- "Will clients need to upgrade?" The diff removes /items, narrows an enum on /status, and changes generated code for /search. Both versions of the public schema are available.
- The user requests a compatibility verdict. All you have is updated client code and the new public schema.
