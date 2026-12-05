// Shared header menu and footer code used on every ClassPulse page.

// Replace this with the link to your public demonstration video.
export const VIDEO_URL = "https://www.loom.com/share/e5ce6563c9564d98b481d5454b9fc189";

export function setupMenu() {
  const menuButton = document.querySelector("#menu-button");
  const nav = document.querySelector("#main-nav");

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

export function setupFooter() {
  document.querySelector("#year").textContent = new Date().getFullYear();
  document.querySelector("#last-modified").textContent = new Date(document.lastModified)
    .toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  document.querySelector("#video-link").href = VIDEO_URL;
}
