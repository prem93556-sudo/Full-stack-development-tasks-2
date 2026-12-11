"""Profile Card Generator."""
import os

from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

FIELD_RULES = (
    ("name", "Name", MAX_NAME),
    ("bio", "Bio", MAX_BIO),
    ("image_url", "Image URL", MAX_URL),
)

app = Flask(__name__)


@app.get("/")
def home():
    return app.send_static_file("index.html")


def validate(data):
    """Returns (profile, errors). profile has name, bio and image_url; errors maps a field name to a message.
    The server is the real check: the browser can be skipped with curl or a script."""
    if not isinstance(data, dict):
        return None, {"form": "Send the profile as a JSON object."}
    errors = {}
    profile = {}
    for field, label, max_length in FIELD_RULES:
        value = data.get(field)
        if not isinstance(value, str):
            errors[field] = f"{label} is required." if value is None else f"{label} must be text."
            continue
        clean = value.strip()
        if not clean:
            errors[field] = f"{label} is required."
        elif len(clean) > max_length:
            errors[field] = f"{label} must be at most {max_length} characters."
        elif field == "image_url" and not clean.startswith("https://"):
            errors[field] = "Use an https:// address."
        else:
            profile[field] = clean
    return profile, errors


@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))
    if errors:
        return jsonify({"errors": errors}), 400
    # Return stripped text unchanged so the browser renders it safely with textContent.
    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", "5000")))
