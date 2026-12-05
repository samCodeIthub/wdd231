// Builds a bar chart with plain HTML, CSS, and JavaScript (no chart libraries).
// Each bar's height is set from the student's score (0 to 100).

export function barChart(scores) {
  const chart = document.createElement("ul");
  chart.className = "bar-chart";

  chart.innerHTML = scores.map((item) => `
    <li class="bar-item">
      <span class="bar-value">${item.score}</span>
      <span class="bar-track"><span class="bar ${item.type}"></span></span>
      <span class="bar-label">${item.label}</span>
    </li>`).join("");

  // Set each bar's height from its score.
  chart.querySelectorAll(".bar").forEach((bar, index) => {
    bar.style.height = `${scores[index].score}%`;
  });

  return chart;
}
