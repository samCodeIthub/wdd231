import { setupMenu, setupFooter } from "./common.js";
import { places } from "../data/discover.mjs";

setupMenu();
setupFooter();

// ----- Visit message using localStorage -----
const visitMessage = document.querySelector("#visit-message");
const lastVisit = Number(localStorage.getItem("discover-last-visit"));
const now = Date.now();
const msPerDay = 1000 * 60 * 60 * 24;

if (!lastVisit) {
  visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else if (now - lastVisit < msPerDay) {
  visitMessage.textContent = "Back so soon! Awesome!";
} else {
  const days = Math.floor((now - lastVisit) / msPerDay);
  visitMessage.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}
localStorage.setItem("discover-last-visit", now);

document.querySelector("#close-visit").addEventListener("click", () => {
  document.querySelector(".visit-banner").hidden = true;
});

// ----- Places of interest cards -----
const grid = document.querySelector("#discover-grid");
const dialog = document.querySelector("#place-dialog");
const areaNames = ["a", "b", "c", "d", "e", "f", "g", "h"];

places.forEach((place, index) => {
  const card = document.createElement("section");
  card.className = `place-card area-${areaNames[index]}`;
  card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="images/${place.image}" alt="${place.alt}" width="300" height="200" loading="lazy">
    </figure>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="learn-more">Learn more</button>`;

  card.querySelector(".learn-more").addEventListener("click", () => showPlace(place));
  grid.append(card);
});

function showPlace(place) {
  dialog.querySelector("h2").textContent = place.name;
  dialog.querySelector("address").textContent = place.address;
  dialog.querySelector(".dialog-more").textContent = place.more;
  dialog.showModal();
}

dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const box = dialog.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right ||
                  event.clientY < box.top || event.clientY > box.bottom;
  if (outside) dialog.close();
});
