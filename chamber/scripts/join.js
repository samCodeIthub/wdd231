import { setupMenu, setupFooter } from "./common.js";

setupMenu();
setupFooter();

// Record the date and time the form was loaded.
document.querySelector("#timestamp").value = new Date().toISOString();

// Open the matching membership benefits modal from each card link.
document.querySelectorAll(".level-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(`#${link.dataset.modal}`).showModal();
  });
});

document.querySelectorAll(".level-modal").forEach((modal) => {
  // Close button inside the modal.
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());

  // Close when the user clicks the backdrop outside the modal box.
  modal.addEventListener("click", (event) => {
    const box = modal.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top || event.clientY > box.bottom;
    if (outside) modal.close();
  });
});
