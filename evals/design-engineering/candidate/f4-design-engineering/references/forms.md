# Forms and feedback

Treat an editable draft and its saved value as separate responsibilities. Find where the project initializes the draft and what event commits it. Give the dialog a single reset point so an error or unrelated render leaves the person's input available.

Use the project's feedback pattern where the person can act on it. Distinguish a field that needs correction from a request that can be retried. Check that keyboard and assistive technology users can find the message and take the next action.

Trace a slow response as well as a rejected one. Ask what a second activation, a dismissal, or a later edit can do while the first request is pending. Use the platform's existing focus and dialog behavior where it covers those transitions.

Exercise a failure followed by recovery, then open the editor again. Compare what the user sees with what the application actually saved.
