import { setupMenu, setupFooter } from "./site.js";
import { getStudents } from "./data.js";
import { saveScore } from "./storage.js";

setupMenu();
setupFooter();

const params = new URLSearchParams(window.location.search);
const typeLabels = { exercise: "Class Exercise", quiz: "Quiz", test: "Test", exam: "Exam" };

// Show a value as plain text (never as HTML).
function show(id, value) {
  document.querySelector(`#${id}`).textContent = value || "Not provided";
}

async function showConfirmation() {
  const students = await getStudents();
  const student = students?.find((item) => item.id === params.get("student"));

  show("student-name", student ? `${student.name} (${student.class})` : params.get("student"));
  show("subject", params.get("subject"));
  show("assessment", `${typeLabels[params.get("type")] || params.get("type")} – ${params.get("label")}`);
  show("score", params.get("score") ? `${params.get("score")}%` : "");
  show("date", params.get("date"));
  show("teacher", params.get("teacher"));
  show("notes", params.get("notes"));

  // Save the new score so it appears on the Students page.
  if (student && params.get("score")) {
    saveScore({
      studentId: student.id,
      subject: params.get("subject"),
      type: params.get("type"),
      label: params.get("label"),
      date: params.get("date"),
      score: Number(params.get("score")),
      timestamp: params.get("timestamp")
    });
  }
}

showConfirmation();
