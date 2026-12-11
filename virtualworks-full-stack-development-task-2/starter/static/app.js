// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Profile Card Generator page.
const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bio = document.getElementById("bio");
const createButton = document.getElementById("create");

bio.addEventListener("input", () => {
  document.getElementById("bio-count").textContent = `${bio.value.length} / 280`;
});

function clearErrors() {
  for (const f of fields) {
    const input = document.getElementById(f);
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    document.getElementById(`${f}-error`).textContent = "";
  }
  message.textContent = "";
  message.className = "";
}

function showErrors(errors) {
  // errors looks like {"name": "Name is required.", "image_url": "..."}; "form" is for the whole form
  for (const [field, text] of Object.entries(errors || {})) {
    const input = document.getElementById(field);
    if (input) {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }
    const target = document.getElementById(`${field}-error`) || message;
    target.textContent = text;
    target.className = "error";
  }
}

function buildAvatarFallback(name) {
  const fallback = document.createElement("div");
  fallback.className = "avatar-fallback";
  fallback.setAttribute("role", "img");
  fallback.setAttribute("aria-label", name);
  fallback.textContent = name.trim().charAt(0).toUpperCase() || "?";
  return fallback;
}

function buildCard(profile) {
  const card = document.createElement("article");
  card.className = "card";

  if (typeof profile.image_url === "string" && profile.image_url.startsWith("https://")) {
    const img = document.createElement("img");
    img.src = profile.image_url;
    img.alt = profile.name;
    img.addEventListener(
      "error",
      () => {
        img.replaceWith(buildAvatarFallback(profile.name));
      },
      { once: true }
    );
    card.append(img);
  } else {
    card.append(buildAvatarFallback(profile.name));
  }

  const heading = document.createElement("h2");
  heading.textContent = profile.name;

  const bioText = document.createElement("p");
  bioText.textContent = profile.bio;

  card.append(heading, bioText);
  return card;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();
  const body = Object.fromEntries(fields.map((f) => [f, document.getElementById(f).value]));
  createButton.disabled = true;
  try {
    const result = await api("POST", "/profile", body);
    if (result.ok && result.data) {
      cardArea.replaceChildren(buildCard(result.data));
      message.textContent = "Profile card created.";
      message.className = "ok";
    } else if (result.status === 400 && result.data && result.data.errors) {
      showErrors(result.data.errors);
    } else {
      message.textContent = errorText(result.data);
      message.className = "error";
    }
  } finally {
    createButton.disabled = false;
  }
});
