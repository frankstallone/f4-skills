"""Render a self-contained comparison of approximate link previews."""
import argparse
import base64
import json
from html import escape
from pathlib import Path

# Field order follows the reading order of each approximate placement.
VIEWS = {
    "discord": ("Discord", "domain title description image"),
    "slack": ("Slack", "domain title description image"),
    "telegram": ("Telegram", "domain title description image"),
    "whatsapp": ("WhatsApp", "image title description domain"),
    "x": ("X", "image title domain"),
    "facebook": ("Facebook", "image domain title"),
    "linkedin": ("LinkedIn", "image title domain"),
    "bluesky": ("Bluesky", "image title description domain"),
    "mastodon": ("Mastodon", "image domain title description"),
    "threads": ("Threads", "image domain title"),
    "google": ("Google Search", "domain title description"),
}
CSS = """
*{box-sizing:border-box}body{margin:0;background:#f4f3f0;color:#202328;font:15px/1.45 system-ui,sans-serif}
main{max-width:1160px;margin:auto;padding:24px}h1{margin:0;font-size:28px}p{margin:6px 0 16px}
h2{font-size:18px;margin:26px 0 8px}.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.surface{--ink:#202328;--muted:#555c65;--accent:#235c9a;--panel:#fff;--edge:#cdd1d5;
 padding:16px;background:#fff;color:var(--ink);border:1px solid #d1d1cf;border-radius:8px}
.dark{--ink:#e8eaed;--muted:#b2b7c0;--accent:#93bdff;--panel:#25282c;--edge:#545960;background:#17191d}
.theme{color:var(--muted);font-size:12px;margin-bottom:12px}.card{max-width:450px;overflow:hidden;
 background:var(--panel);border:1px solid var(--edge);border-radius:10px;font:15px/1.3 Arial,sans-serif;overflow-wrap:anywhere}
.card>*:not(.image){margin:6px 12px}.domain,.description,.title{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
.domain{font-size:12px;color:var(--muted);-webkit-line-clamp:1}.description{-webkit-line-clamp:2;color:var(--muted)}
.title{font-weight:650;-webkit-line-clamp:2}.image{aspect-ratio:1.91;background-image:var(--art);background-size:cover;background-position:center}
.discord,.slack,.telegram{border-radius:4px;border-left:4px solid var(--edge);padding:5px 0;max-width:390px}
.discord .title,.slack .title,.telegram .title,.google .title{color:var(--accent)}
.discord .image,.slack .image,.telegram .image{margin:10px 12px 5px;border-radius:4px;
 aspect-ratio:auto;height:var(--fit);max-height:210px;background-size:contain;background-repeat:no-repeat;background-position:left center}
.slack{border-width:0 0 0 3px;background:transparent;max-width:430px}.slack .image{max-height:150px}
.telegram{border-left-color:#549aca;max-width:330px}.whatsapp,.summary{display:flow-root;max-width:345px}
.whatsapp .image,.summary .image{float:left;width:88px;height:88px;margin-right:10px;aspect-ratio:1}
.x:not(.summary){position:relative}.x:not(.summary) .image+.title{position:absolute;bottom:23px;left:0;
 background:#161616de;color:#fff;padding:2px 6px;border-radius:4px;font-size:13px;-webkit-line-clamp:1;max-width:90%}
.facebook .domain{text-transform:uppercase}.linkedin .image{aspect-ratio:1.91}.linkedin .title,.threads .title{-webkit-line-clamp:1}
.bluesky .image{aspect-ratio:1.91}.mastodon .domain,.threads .domain{font-size:13px}
.google{background:transparent;border:none}.google .title{font-size:20px;font-weight:400}.google .domain{color:var(--ink)}
@media(max-width:760px){.pair{grid-template-columns:1fr}main{padding:12px}}
"""

def render(spec, selected, directory):
    assets = {}
    def art_style(name):
        path = (directory / name).resolve()
        if path not in assets:
            mime = {".png": "png", ".jpg": "jpeg", ".jpeg": "jpeg", ".webp": "webp",
                    ".gif": "gif", ".avif": "avif"}.get(path.suffix.lower())
            if not mime:
                raise ValueError(f"Unsupported image format: {path.suffix}")
            data = base64.b64encode(path.read_bytes()).decode("ascii")
            assets[path] = f'url(data:image/{mime};base64,{data})'
        return f'--art:var(--asset{list(assets).index(path)})'

    overrides = spec.get("placements", {})
    if not isinstance(overrides, dict) or set(overrides).difference(VIEWS):
        raise ValueError("Use placement names from --help")
    sections = []
    for key in selected:
        label, order = VIEWS[key]
        fields = dict(spec, **overrides.get(key, {}))
        variant = fields.get("variant", "summary_large_image")
        if key == "x" and variant not in ("summary", "summary_large_image"):
            raise ValueError(f"Unknown X card type: {variant}")
        summary = key == "x" and variant == "summary"
        if summary:
            order = "image domain title description"
        content = []
        for field in order.split():
            value = fields.get(field)
            if not value:
                continue
            if field == "image":
                content.append(f'<div class="image" role="img" aria-label="Card artwork" style="{art_style(value)}"></div>')
            else:
                content.append(f'<div class="{field}">{escape(value)}</div>')
        if not content:
            content.append('<div class="domain">No preview fields supplied</div>')
        card = f'<div class="card {key}{" summary" if summary else ""}">{"".join(content)}</div>'
        pair = ''.join(f'<div class="surface {mode}"><div class="theme">{mode.title()} · Mockup</div>{card}</div>'
                       for mode in ("light", "dark"))
        sections.append(f'<section><h2>{label}</h2><div class="pair">{pair}</div></section>')
    css_assets = ''.join(f'--asset{i}:{data};' for i, data in enumerate(assets.values()))
    note = escape(spec.get("note", ""))
    return f'''<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Social card proofs</title>
<style>{CSS}:root{{{css_assets}--fit:180px}}</style><main><h1>Social card proofs</h1>
<p>Offline mockups · Approximate crops and text wrapping. {note}</p>{"".join(sections)}</main></html>'''


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("spec", type=Path, help="JSON with copy and local artwork paths")
    parser.add_argument("output", type=Path, help="HTML proof sheet")
    parser.add_argument("--only", choices=VIEWS, nargs="+", help="limit proof to these placements")
    args = parser.parse_args()
    try:
        spec = json.loads(args.spec.read_text(encoding="utf-8"))
        if not isinstance(spec, dict):
            raise ValueError("Expected a JSON object")
        html = render(spec, args.only or VIEWS, args.spec.parent)
        args.output.write_text(html, encoding="utf-8")
    except (OSError, ValueError, TypeError, AttributeError) as exc:
        parser.exit(2, f"Could not render proof: {exc}\n")
