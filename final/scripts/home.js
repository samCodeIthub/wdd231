import { setupMenu, setupFooter } from "./site.js";
import { getStudents, scoresFor, average, trend, needsAttention } from "./data.js";

setupMenu();
setupFooter();

const summary = document.querySelector("#class-summary");
const improvedList = document.querySelector("#most-improved");

async function showHome() {
  const students = await getStudents();

  if (!students) {
    summary.innerHTML = `<p class="message">Class data could not be loaded. Please try again later.</p>`;
    improvedList.innerHTML = "";
    return;
  }

  const allScores = students.flatMap((student) => student.scores);
  const helpCount = students.filter((student) => needsAttention(scoresFor(student))).length;

  summary.innerHTML = `
    <div class="stat"><span class="stat-number">${students.length}</span><span class="stat-label">Students</span></div>
    <div class="stat"><span class="stat-number">${average(allScores)}%</span><span class="stat-label">Class average</span></div>
    <div class="stat"><span class="stat-number">${helpCount}</span><span class="stat-label">Need help</span></div>`;

  // Top three students by improvement across the term.
  const topThree = students
    .map((student) => ({ student, change: trend(scoresFor(student)).change }))
    .sort((a, b) => b.change - a.change)
    .slice(0, 3);

  improvedList.innerHTML = topThree.map(({ student, change }) => `
    <article class="improved-card">
      <h3>${student.name}</h3>
      <p>${student.class}</p>
      <p class="improved-change">+${change} points</p>
      <p>Average: ${average(scoresFor(student))}%</p>
    </article>`).join("");
}

showHome();
