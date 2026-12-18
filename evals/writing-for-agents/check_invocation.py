"""Check the two generated skills in a temporary Codex profile without inference."""

import argparse
import json
import os
import subprocess
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from threading import Thread

CASES = {
    "matching": "Draft a release brief from this diff.",
    "named": "$deploy-brief Draft a release brief from this diff.",
    "unrelated": "Review authentication code for security only.",
}


class Probe(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        request = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        text = json.dumps(request["input"])
        self.server.observations.append({
            "manual_path": "deploy-brief/SKILL.md" in text,
            "manual_body": "docs/rollback.md" in text,
            "automatic_path": "contract-review/SKILL.md" in text,
        })
        # End this request before any model response or tool use.
        self.send_error(400, "Probe complete")


def check(source, directory, server):
    home = directory / "codex"
    for name in ("deploy-brief/SKILL.md", "deploy-brief/agents/openai.yaml",
                 "contract-review/SKILL.md"):
        target = home / "skills" / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes((source / name).read_bytes())
    (home / "config.toml").write_text(f'''model_provider = "probe"
model = "gpt-6.3-astra"
[model_providers.probe]
name = "Local test"
base_url = "http://127.0.0.1:{server.server_port}/v1"
wire_api = "responses"
request_max_retries = 0
stream_max_retries = 0
''', encoding="utf-8")
    env = {"HOME": str(directory), "CODEX_HOME": str(home), "PATH": os.environ["PATH"]}
    for case, prompt in CASES.items():
        server.observations = []
        subprocess.run(
            ["codex", "exec", "--skip-git-repo-check", "--ephemeral",
             "--sandbox", "read-only", prompt],
            cwd=directory, env=env, capture_output=True, timeout=20, check=False,
        )
        expected = {"manual_path": case == "named", "manual_body": case == "named",
                    "automatic_path": True}
        if server.observations != [expected]:
            raise SystemExit(f"{source} {case} expected {expected}, got {server.observations}")
        print(source, case, "passed")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sources", type=Path, nargs="+",
                        help="Directories containing deploy-brief/ and contract-review/")
    args = parser.parse_args()
    with HTTPServer(("127.0.0.1", 0), Probe) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            for source in args.sources:
                with tempfile.TemporaryDirectory() as directory:
                    check(source, Path(directory), server)
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
