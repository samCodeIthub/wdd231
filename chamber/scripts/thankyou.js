import { setupMenu, setupFooter } from "./common.js";

setupMenu();
setupFooter();

// Read the submitted form values from the URL query string.
const params = new URLSearchParams(window.location.search);
const fields = ["first", "last", "email", "phone", "organization"];

fields.forEach((field) => {
  // textContent shows the value as plain text, never as HTML.
  document.querySelector(`#${field}`).textContent = params.get(field) || "Not provided";
});

const loaded = new Date(params.get("timestamp"));
document.querySelector("#timestamp").textContent = Number.isNaN(loaded.getTime())
  ? "Not provided"
  : `${loaded.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} at ${loaded.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
