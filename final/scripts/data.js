// Loads the student data and calculates averages and progress trends.
import { getSavedScores } from "./storage.js";

const DATA_URL = "data/students.json";

export async function getStudents() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Could not load student data (status ${response.status})`);
    }
    const students = await response.json();

    // Add any scores the teacher recorded with the form (stored in localStorage).
    getSavedScores().forEach((record) => {
      const student = students.find((item) => item.id === record.studentId);
      if (student) student.scores.push(record);
    });

    return students;
  } catch (error) {
    console.error("Error loading students:", error);
    return null;
  }
}

// Scores for one subject (or all subjects), oldest first.
export function scoresFor(student, subject = "all") {
  return student.scores
    .filter((item) => subject === "all" || item.subject === subject)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function average(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, item) => sum + Number(item.score), 0);
  return Math.round(total / scores.length);
}

// Compare the first half of the term with the second half.
export function trend(scores) {
  const half = Math.floor(scores.length / 2);
  const change = average(scores.slice(-half)) - average(scores.slice(0, half));
  if (change >= 5) return { label: "Improving", className: "up", change };
  if (change <= -5) return { label: "Declining", className: "down", change };
  return { label: "Steady", className: "steady", change };
}

export function needsAttention(scores) {
  return trend(scores).className === "down" || average(scores) < 50;
}
