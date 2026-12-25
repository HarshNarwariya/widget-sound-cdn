from pathlib import Path

from flask import Flask, send_from_directory
from flask_cors import CORS

HOST_ROOT = Path(__file__).resolve().parent
WIDGETS_ROOT = HOST_ROOT / "widgets"
SOUNDS_ROOT = HOST_ROOT / "sound-cdn"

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
    app.run(host="127.0.0.1", port=5050, debug=True)