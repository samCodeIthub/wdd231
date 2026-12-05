import { setupMenu, setupFooter } from "./site.js";
import { getStudents, scoresFor, average, trend, needsAttention } from "./data.js";
import { getFilters, saveFilters } from "./storage.js";
import { barChart } from "./chart.js";

setupMenu();
setupFooter();

const list = document.querySelector("#student-list");
const countText = document.querySelector("#student-count");
const classFilter = document.querySelector("#class-filter");
const subjectFilter = document.querySelector("#subject-filter");
const attentionFilter = document.querySelector("#attention-filter");
const dialog = document.querySelector("#student-dialog");

let students = [];
const filters = getFilters();

// Show the filter choices the teacher used last time (saved in localStorage).
classFilter.value = filters.className;
subjectFilter.value = filters.subject;
attentionFilter.checked = filters.attentionOnly;

function displayStudents() {
  const subject = subjectFilter.value;
  const shown = students.filter((student) => {
    const scores = scoresFor(student, subject);
    const classMatch = classFilter.value === "all" || student.class === classFilter.value;
    const attentionMatch = !attentionFilter.checked || needsAttention(scores);
    return classMatch && attentionMatch;
  });

  countText.textContent = `Showing ${shown.length} of ${students.length} students`;
  list.innerHTML = "";

  shown.forEach((student) => {
    const scores = scoresFor(student, subject);
    const status = trend(scores);
    const latest = scores[scores.length - 1];

    const card = document.createElement("article");
    card.className = "student-card";
    card.innerHTML = `
      <h2>${student.name}</h2>
      <p class="trend ${status.className}">${status.label}</p>
      <dl>
        <dt>Class</dt><dd>${student.class}</dd>
        <dt>Subject</dt><dd>${subject === "all" ? "All subjects" : subject}</dd>
        <dt>Average</dt><dd>${average(scores)}%</dd>
        <dt>Latest score</dt><dd>${latest.score}% (${latest.label})</dd>
      </dl>
      <button type="button" class="button">View progress chart</button>`;

    card.querySelector("button").addEventListener("click", () => showDetails(student));
    list.append(card);
  });
}

function showDetails(student) {
  const subjects = subjectFilter.value === "all"
    ? ["Mathematics", "English", "Science"]
    : [subjectFilter.value];

  dialog.querySelector("#dialog-title").textContent = student.name;
  dialog.querySelector("#dialog-info").textContent =
    `${student.class} · Overall average ${average(scoresFor(student))}%`;

  const charts = dialog.querySelector("#dialog-charts");
  charts.innerHTML = "";
  subjects.forEach((subject) => {
    const scores = scoresFor(student, subject);
    const section = document.createElement("section");
    section.className = "chart-block";
    section.innerHTML = `<h3>${subject} <span class="trend ${trend(scores).className}">${trend(scores).label}</span></h3>`;
    section.append(barChart(scores));
    charts.append(section);
  });

  dialog.showModal();
}

function updateFilters() {
  saveFilters({
    className: classFilter.value,
    subject: subjectFilter.value,
    attentionOnly: attentionFilter.checked
  });
  displayStudents();
}

[classFilter, subjectFilter, attentionFilter].forEach((control) => {
  control.addEventListener("change", updateFilters);
});

dialog.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const box = dialog.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right ||
                  event.clientY < box.top || event.clientY > box.bottom;
  if (outside) dialog.close();
});

async function init() {
  const data = await getStudents();
  if (!data) {
    list.innerHTML = `<p class="message">Student data could not be loaded. Please try again later.</p>`;
    countText.textContent = "";
    return;
  }
  students = data;
  displayStudents();
}

init();
