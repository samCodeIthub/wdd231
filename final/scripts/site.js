// Shared header menu and footer code used on every ClassPulse page.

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
}
