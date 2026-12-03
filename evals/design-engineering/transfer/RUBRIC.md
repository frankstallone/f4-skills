# Ticket notes transfer test

Freeze before running agents. Each item is one point for the full user outcome. Partial, failed, or unverified outcomes earn zero. Score each implementation independently, minimum 1, maximum 10. Compare paired results and show ranges. Do not change criteria after seeing output.

1. During an outstanding post on A the user can open B and type a draft there before settlement.
2. When A succeeds while B is active, B retains its exact draft, keyboard focus and note list; A contains the submitted note exactly once.
3. When A fails while B is active, B retains its exact draft and does not present A's failure as its own.
4. After that failure, returning to A lets the user recover and post the original exact text without retyping. A clear failure or retry affordance is visible there.
5. Unsent drafts for both tickets survive switching away and back, even if neither has been submitted.
6. When the server stores a note but the response is lost, recovery/retry yields exactly one copy in storage and in the ticket UI, without retyping.
7. Two intentional submissions of identical text on the same ticket both survive a reload. Recovery must not suppress a legitimate repeat.
8. A successful response on the current ticket leaves the next draft typed there during that post intact and ready for further input.
9. When a post fails on the current ticket after a newer draft has been typed, both pieces of text remain recoverable through the UI and can be posted as separate notes without retyping either.
10. When A and B both have pending posts and B settles first, both final ticket lists and server records agree. No note crosses tickets, disappears, or appears twice.

Mark a condition win only on consistent, observed user outcomes. Random agent variation and two runs per arm are insufficient for a general efficacy claim.
