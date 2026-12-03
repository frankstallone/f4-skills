# Link previews

## Choose views

Use the destinations the user names. For an unrestricted request to generate or review a social card, use the full comparison sheet. It covers the placements in [Polypane’s social card workflow](https://polypane.app/docs/social-card-and-open-graph-workflow/) in light and dark themes. Google Search is a companion search result. For another destination, use a current reference for that client. A profile banner follows the separate crop workflow in the main skill.

For example, “Review this card for Discord” calls for a Discord proof and findings about the existing artwork. “Create a social card for this page” calls for clean artwork and a comparison sheet across the supported placements.

## Collect the inputs

For a URL, read the HTML served at the exact share address. Record the page title and description, Open Graph fields, X card fields and image URLs. Preserve differences between the chosen fields, including a separate X image. Inspect the public image signed out. A sign-in page, failed response or wrong image is a finding. Keep proposed fixes separate from the current preview.

For an image or brief without a URL, use the supplied copy or draft copy from the brief. Identify which inputs are proposed. For new artwork without a size requirement, start with a 1200 × 630 canvas and inspect the smaller crops before exporting. The canvas size is a working default.

## Make the proofs

Use a current capture from the named platform when available. If [Polypane Automation](https://polypane.app/docs/automation/) is connected, its screenshot tool can capture a social preview. Label these sources “Platform capture” and “Polypane simulation” respectively. Record the client, theme and width when known. Use a narrow view as well when the layout changes on a phone.

For an offline comparison, use the bundled renderer. It draws approximate placements from supplied fields and local artwork. It runs without an account, network access or third-party packages. Save the inputs in `card.json`. From the skill directory, run either command.

```sh
python3 scripts/preview.py card.json proof.html
python3 scripts/preview.py card.json discord.html --only discord
```

Use `--help` to see the available placements. Open the saved HTML in a browser and inspect it at normal zoom. It contains the images and both themes. For a side-by-side design decision, render each candidate with the same fields, placements and viewport.

Supply a JSON object like this. Image paths are relative to the JSON file. Use the real domain and copy for a URL review.

```json
{
  "domain": "example.org",
  "title": "River walk field guide",
  "description": "A printable map of six public river access points.",
  "image": "river-guide.png",
  "note": "Proposed artwork and copy.",
  "placements": {
    "x": {"variant": "summary", "title": "River walk map"},
    "google": {"title": "River walk field guide | Example", "description": "Find the six access points."}
  }
}
```

Supply a placement override when its selected text or image differs. Omit a field from the top-level object when it is unavailable. Within a placement, omitted fields inherit the top-level value. Use an empty string to clear one. Set X’s variant to `summary` or `summary_large_image` when known. For Google, use the page’s search title and meta description for the text estimate. [Google may select different text for the actual query](https://developers.google.com/search/help/site-appearance-faq).

The offline sheet shows ordinary link layouts. Its crops, line limits and colors are estimates. It does not reproduce crawler decisions, cached cards, app-specific embeds or every device. When the answer depends on a precise cutoff, client variant or missing embed, compare against a current capture or report the view as unverified.

## Verify implementation

Inspect the raw HTML response again after the change. Check that the requested URL serves the intended title, description, card type and absolute image URL. Fetch that image without credentials, confirm it decodes and compare it with the approved file. State which URL you tested and which evidence you saw. A correct HTML response establishes what the site serves. A platform capture establishes what that client displayed.
