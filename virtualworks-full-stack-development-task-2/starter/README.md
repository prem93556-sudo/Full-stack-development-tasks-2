# Profile Card Generator

A full-stack web application built with Flask and vanilla JavaScript that lets users create a safe, validated profile card from a name, bio, and `https://` avatar image URL. It validates all inputs on the server and renders user-provided text safely using DOM APIs (`createElement` and `textContent`) to prevent XSS.

<!-- Capture and save these two screenshots from http://127.0.0.1:5000 in your browser -->
![Valid profile card](screenshot-valid.png)
![Validation error message](screenshot-error.png)

## Built with
Python, Flask, HTML, CSS, JavaScript (`fetch`)

## Run it on your computer
Requirements: Python 3.10 or newer.

Windows (PowerShell):
```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

macOS / Linux:
```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

Open http://127.0.0.1:5000

## API
| Method | Path | What it does |
|---|---|---|
| POST | `/profile` | Validate a profile (`name`, `bio`, `image_url`) and return cleaned JSON or field errors |

### Validation rules
- `name`: required string, trimmed, 1–60 characters
- `bio`: required string, trimmed, 1–280 characters
- `image_url`: required string, trimmed, at most 500 characters, must start with `https://`

## How I tested it
Started the server (`python app.py`) and ran `python ../check_profile.py` in another terminal:

```text
PASS  accepted: a normal profile
PASS    the reply returns the same values: a normal profile
PASS  accepted: HTML in the bio is accepted and returned unchanged
PASS    the reply returns the same values: HTML in the bio is accepted and returned unchanged
PASS  accepted: symbols in the name
PASS    the reply returns the same values: symbols in the name
PASS  accepted: a name in Hindi
PASS    the reply returns the same values: a name in Hindi
PASS  accepted: a bio of exactly 280 characters
PASS    the reply returns the same values: a bio of exactly 280 characters
PASS  refused with 400: the name is missing
PASS    the 400 reply has an error message: the name is missing
PASS  refused with 400: the name is only spaces
PASS    the 400 reply has an error message: the name is only spaces
PASS  refused with 400: a name of 61 characters
PASS    the 400 reply has an error message: a name of 61 characters
PASS  refused with 400: the bio is empty
PASS    the 400 reply has an error message: the bio is empty
PASS  refused with 400: a bio of 281 characters
PASS    the 400 reply has an error message: a bio of 281 characters
PASS  refused with 400: the image URL is missing
PASS    the 400 reply has an error message: the image URL is missing
PASS  refused with 400: an http:// image URL
PASS    the 400 reply has an error message: an http:// image URL
PASS  refused with 400: an image URL without a scheme
PASS    the 400 reply has an error message: an image URL without a scheme
PASS  refused with 400: a javascript: URL
PASS    the 400 reply has an error message: a javascript: URL
PASS  refused with 400: an ftp:// URL
PASS    the 400 reply has an error message: an ftp:// URL
PASS  refused with 400: the name is a number
PASS    the 400 reply has an error message: the name is a number
PASS  refused with 400: the bio is a list
PASS    the 400 reply has an error message: the bio is a list
PASS  refused with 400: a body that is not JSON

23 passed, 0 failed
```

## Project structure
```text
app.py            Flask server, validation, and API routes
requirements.txt  Python dependencies (Flask)
static/
  index.html      Profile form and card area markup
  app.js          Form submission, error display, and safe DOM card builder
  style.css       Page, form, error, and card styles
```

## What I learned
- Server-side validation must enforce types, trimming, lengths, and `https://` URL prefixes regardless of HTML form attributes (`maxlength`, `type="url"`), because requests can bypass the browser.
- User text should not be HTML-escaped on the server; returning raw cleaned text and rendering with `document.createElement` and `textContent` prevents XSS while displaying tags like `<b>hi</b>` literally.

## Credits
- Practice avatar illustrations provided by VirtualWorks (`avatar_urls.txt`).
