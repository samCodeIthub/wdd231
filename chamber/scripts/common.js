// Shared header menu and footer behaviour for the join and thank-you pages.
export function setupMenu() {
  const menuToggle = document.querySelector("#menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

export function setupFooter() {
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  const modified = new Date(document.lastModified);
  document.querySelector("#last-modified").textContent = modified.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
}
