import json
import os
import re
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib import request as urllib_request

from flask import Flask, Response, jsonify, request, send_from_directory
from flask_cors import CORS

HOST_ROOT = Path(__file__).resolve().parent
WIDGETS_ROOT = HOST_ROOT / "widgets"
SOUNDS_ROOT = HOST_ROOT / "sound-cdn"
IMAGES_ROOT = HOST_ROOT / "images"
PATHS_ROOT = HOST_ROOT / "paths"
PATH_ID_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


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

ELEVENLABS_API_KEY = os.getenv("ELEVENLABS_API_KEY", "").strip()
ELEVENLABS_VOICE_ID = os.getenv("ELEVENLABS_VOICE_ID", "TX3LPaxmHKxFdv7VOQHJ").strip()
ELEVENLABS_MODEL_ID = os.getenv("ELEVENLABS_MODEL_ID", "eleven_turbo_v2_5").strip()

app = Flask(__name__)
CORS(
    app,
    origins="*",
    allow_headers="*",
    methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
    expose_headers="*",
)


@app.get("/widgets/<path:asset_path>")
def serve_widget(asset_path: str):
    return send_from_directory(WIDGETS_ROOT, asset_path)


@app.get("/sounds/<path:asset_path>")
def serve_sound(asset_path: str):
    return send_from_directory(SOUNDS_ROOT, asset_path)


@app.get("/images/<path:asset_path>")
def serve_image(asset_path: str):
    return send_from_directory(IMAGES_ROOT, asset_path)


@app.get("/paths")
def list_paths():
    catalog_path = HOST_ROOT / "paths.json"
    if not catalog_path.is_file():
        return jsonify([])

    return send_from_directory(HOST_ROOT, "paths.json", mimetype="application/json")


@app.get("/paths/<path_id>")
def serve_path(path_id: str):
    if not PATH_ID_PATTERN.fullmatch(path_id):
        return jsonify({"error": "Invalid path id"}), 400

    file_path = PATHS_ROOT / f"{path_id}.json"
    if not file_path.is_file():
        return jsonify({"error": "Path not found"}), 404

    return send_from_directory(PATHS_ROOT, f"{path_id}.json", mimetype="application/json")


@app.post("/api/tts")
def text_to_speech():
    if not ELEVENLABS_API_KEY:
        return jsonify({"error": "ELEVENLABS_API_KEY is not configured"}), 500

    body = request.get_json(silent=True) or {}
    text = (body.get("text") or "").strip()
    if not text:
        return jsonify({"error": "No text to speak"}), 400

    model_id = (body.get("model_id") or ELEVENLABS_MODEL_ID).strip()
    voice_id = (body.get("voice_id") or ELEVENLABS_VOICE_ID).strip()

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"
    payload = json.dumps({"text": text, "model_id": model_id}).encode("utf-8")
    eleven_req = urllib_request.Request(
        url,
        data=payload,
        method="POST",
        headers={
            "xi-api-key": ELEVENLABS_API_KEY,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
    )

    try:
        with urllib_request.urlopen(eleven_req, timeout=90) as resp:
            return Response(resp.read(), mimetype="audio/mpeg")
    except HTTPError as err:
        detail = err.read().decode("utf-8", errors="replace")
        return jsonify({"error": detail or err.reason}), err.code
    except URLError as err:
        return jsonify({"error": str(err.reason)}), 502


@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(host=HOST, port=PORT, debug=DEBUG)