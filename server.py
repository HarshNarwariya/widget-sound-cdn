import os
from pathlib import Path

from flask import Flask, send_from_directory
from flask_cors import CORS

HOST_ROOT = Path(__file__).resolve().parent
WIDGETS_ROOT = HOST_ROOT / "widgets"
SOUNDS_ROOT = HOST_ROOT / "sound-cdn"


def load_env_file(env_path: Path) -> None:
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        key, sep, value = line.partition("=")
        if not sep:
            continue
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


load_env_file(HOST_ROOT / ".env")

HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "5050"))
DEBUG = os.getenv("DEBUG", "false").strip().lower() in ("1", "true", "yes", "on")

app = Flask(__name__)
CORS(app)


@app.get("/widgets/<path:asset_path>")
def serve_widget(asset_path: str):
    return send_from_directory(WIDGETS_ROOT, asset_path)


@app.get("/sounds/<path:asset_path>")
def serve_sound(asset_path: str):
    return send_from_directory(SOUNDS_ROOT, asset_path)


@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(host=HOST, port=PORT, debug=DEBUG)