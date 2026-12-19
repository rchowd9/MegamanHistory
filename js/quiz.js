import { QUIZ } from "./data.js";
import { playBeep } from "./audio.js";

let currentQ = 0;
let score = 0;
let isFinished = false;

const quizProgress = document.getElementById("quiz-progress");
const quizScore = document.getElementById("quiz-score");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNextBtn = document.getElementById("quiz-next-btn");

function loadQuestion() {
  isFinished = false;
  const item = QUIZ[currentQ];
  quizProgress.textContent = `QUESTION ${currentQ + 1} / ${QUIZ.length}`;
  quizScore.textContent = `SCORE: ${score}`;
  quizQuestion.textContent = item.q;
  quizFeedback.textContent = "";
  quizNextBtn.classList.add("hidden");
  quizOptions.innerHTML = "";

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedIdx, btn) {
  const item = QUIZ[currentQ];
  const allBtns = quizOptions.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedIdx === item.answer) {
    btn.classList.add("correct");
    score++;
    quizScore.textContent = `SCORE: ${score}`;
    quizFeedback.textContent = `CORRECT! ${item.note}`;
    playBeep(880, 0.12);
  } else {
    btn.classList.add("wrong");
    allBtns[item.answer].classList.add("correct");
    quizFeedback.textContent = `MISSED! ${item.note}`;
    playBeep(200, 0.16, "sawtooth");
  }

  quizNextBtn.textContent = currentQ < QUIZ.length - 1 ? "NEXT STAGE" : "VIEW RESULTS";
  quizNextBtn.classList.remove("hidden");
}

export function initQuiz() {
  quizNextBtn.addEventListener("click", () => {
    playBeep(520, 0.06);
    if (isFinished) {
      currentQ = 0;
      score = 0;
      loadQuestion();
      return;
    }

    if (currentQ < QUIZ.length - 1) {
      currentQ++;
      loadQuestion();
    } else {
      isFinished = true;
      quizQuestion.textContent = `MISSION COMPLETE! Final Score: ${score} / ${QUIZ.length}`;
      quizOptions.innerHTML = "";
      quizFeedback.textContent =
        score === QUIZ.length
          ? "S-RANK! Dr. Light is proud of you."
          : "Good work, Maverick Hunter! Try again for an S-Rank.";
      quizNextBtn.textContent = "RETRY QUIZ";
    }
  });

  loadQuestion();
}