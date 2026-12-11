VirtualWorks Full Stack Development internship
Task 2: User Profile Card Generator
============================================================

A starter project, an API contract with exact limits, test inputs with a checker script,
practice avatar URLs and a guide to showing user text safely.

WHAT IS INSIDE
--------------
- README_template.md
    A README to fill, with places for the two screenshots (valid and invalid).
- api_contract.md
    POST /profile: the JSON to send, the limits (name 60, bio 280, image URL https:// only),
    and the success and error replies.
- avatar_urls.txt
    Six https image URLs of cartoon avatars hosted by VirtualWorks, for testing the form.
- card_mockup.png
    A layout idea for the form, the card, the character counter and the error messages.
- check_profile.py
    Sends every case in test_inputs.json to your server and checks the status codes and
    replies.
- safe_rendering.md
    Why textContent (not innerHTML) and how to build the card with createElement, with an
    example for a DIFFERENT feature (comments).
- starter/
    A Flask starter with the validate() function and the POST /profile route to complete,
    the form page and the card styles.
- test_inputs.json
    Valid and invalid profiles with the expected status code; check_profile.py sends them
    all.

USEFUL LINKS
------------
- MDN: Node.textContent: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
- OWASP: Cross Site Scripting Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

HOW TO USE THESE FILES
----------------------
1. Complete validate() and the route in starter/app.py, then the card in static/app.js.
2. Run your server and then: python check_profile.py
3. Type <b>hi</b> into the bio: the card must show the tags as typed, not bold text.
4. Fill the README and add both screenshots.

GOOD TO KNOW
------------
- If you choose other limits or field names, change test_inputs.json or FIELDS at the top of
  check_profile.py to match, and say so in your README.

These files were made by VirtualWorks for internship practice. You may use them in this
task and show your finished work in your portfolio.
