"""Run from the app directory with python3 serve.py [port]. Data lasts for one process."""
import json
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

tickets = {"A": {}, "B": {}}


class Handler(BaseHTTPRequestHandler):
    def send(self, status, data, kind="application/json"):
        body = json.dumps(data).encode() if kind == "application/json" else data
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path in ("/api/A", "/api/B"):
            self.send(200, list(tickets[self.path[-1]].values()))
            return
        files = {"/": ("index.html", "text/html"), "/index.html": ("index.html", "text/html"),
                 "/app.js": ("app.js", "text/javascript"), "/client.js": ("client.js", "text/javascript")}
        if self.path in files:
            name, kind = files[self.path]
            self.send(200, Path(name).read_bytes(), kind)
        else:
            self.send(404, {})

    def do_POST(self):
        if self.path not in ("/api/A", "/api/B"):
            self.send(404, {})
            return
        data = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        items = tickets[self.path[-1]]
        key = data.get("submissionId")
        text = data.get("text")
        if not key or not isinstance(text, str) or not text.strip():
            self.send(400, {"error": "Invalid note"})
        elif key in items and items[key]["text"] != text:
            self.send(409, {"error": "Submission ID already used"})
        else:
            items[key] = {"submissionId": key, "text": text}
            self.send(200, items[key])


server = HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8000), Handler)
print(server.server_port, flush=True)
server.serve_forever()
