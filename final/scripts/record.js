import { setupMenu, setupFooter } from "./site.js";
import { getStudents } from "./data.js";

setupMenu();
setupFooter();

// Record when the form was opened, and default the date to today.
document.querySelector("#timestamp").value = Date.now();
document.querySelector("#date").value = new Date().toISOString().slice(0, 10);

// Fill the student list from the JSON data.
async function loadStudentOptions() {
  const select = document.querySelector("#student");
  const students = await getStudents();

  if (!students) {
    select.insertAdjacentHTML("afterend", `<span class="message">Students could not be loaded. Please refresh the page.</span>`);
    return;
  }

  students
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((student) => {
      select.insertAdjacentHTML("beforeend", `<option value="${student.id}">${student.name} (${student.class})</option>`);
    });
}

loadStudentOptions();
