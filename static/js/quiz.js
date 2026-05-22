const DIFFICULTY_LABELS = { 1: "Easy", 2: "Medium", 3: "Hard" };
const DIFFICULTY_CLASSES = { 1: "easy", 2: "medium", 3: "hard" };

let questions = [];
let currentIndex = 0;
let score = 0;
let selectedChoice = null;
let answered = false;

const loadingEl      = document.getElementById("loading");
const containerEl    = document.getElementById("quiz-container");
const resultsEl      = document.getElementById("results");
const progressText   = document.getElementById("progress-text");
const progressBar    = document.getElementById("progress-bar");
const difficultyBadge = document.getElementById("difficulty-badge");
const questionText   = document.getElementById("question-text");
const choicesEl      = document.getElementById("choices");
const feedbackEl     = document.getElementById("feedback");
const checkBtn       = document.getElementById("check-btn");
const nextBtn        = document.getElementById("next-btn");

async function loadQuiz() {
  const response = await fetch("/api/quiz?count=10");
  const data = await response.json();
  questions = data.questions;
  loadingEl.style.display = "none";
  containerEl.style.display = "block";
  showQuestion();
}

function showQuestion() {
  const q = questions[currentIndex];
  const total = questions.length;

  progressText.textContent = `Question ${currentIndex + 1} of ${total}`;
  progressBar.style.width = `${(currentIndex / total) * 100}%`;

  const diffLabel = DIFFICULTY_LABELS[q.difficulty] || "";
  const diffClass = DIFFICULTY_CLASSES[q.difficulty] || "easy";
  difficultyBadge.textContent = diffLabel;
  difficultyBadge.className = `difficulty-badge ${diffClass}`;

  questionText.textContent = q.text;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.dataset.index = i;
    btn.addEventListener("click", () => selectChoice(i));
    choicesEl.appendChild(btn);
  });

  selectedChoice = null;
  answered = false;
  checkBtn.disabled = true;
  checkBtn.style.display = "inline-block";
  nextBtn.style.display = "none";
  feedbackEl.style.display = "none";
  feedbackEl.textContent = "";
}

function selectChoice(index) {
  if (answered) return;
  selectedChoice = index;
  document.querySelectorAll(".choice-btn").forEach((btn, i) => {
    btn.classList.toggle("selected", i === index);
  });
  checkBtn.disabled = false;
}

function checkAnswer() {
  if (selectedChoice === null || answered) return;
  answered = true;

  const q = questions[currentIndex];
  const correct = selectedChoice === q.answer;
  if (correct) score++;

  document.querySelectorAll(".choice-btn").forEach((btn, i) => {
    if (i === q.answer) btn.classList.add("correct");
    else if (i === selectedChoice && !correct) btn.classList.add("incorrect");
    btn.disabled = true;
  });

  feedbackEl.className = `feedback ${correct ? "correct" : "incorrect"}`;
  feedbackEl.textContent = correct
    ? "Correct! Great work!"
    : "Not quite — the correct answer is highlighted in green.";
  feedbackEl.style.display = "block";

  checkBtn.style.display = "none";
  nextBtn.style.display = "inline-block";
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See Results" : "Next Question →";
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResults();
  } else {
    showQuestion();
  }
}

function showResults() {
  containerEl.style.display = "none";
  resultsEl.style.display = "block";

  const pct = score / questions.length;
  let icon = "🎉";
  let message = "";
  if (pct === 1)       { icon = "🏆"; message = "Perfect score! You're an algebra star!"; }
  else if (pct >= 0.8) { icon = "🌟"; message = "Amazing work! You really know your algebra!"; }
  else if (pct >= 0.6) { icon = "👍"; message = "Good effort! A bit more practice and you'll ace it!"; }
  else if (pct >= 0.4) { icon = "💪"; message = "Keep going — every quiz makes you stronger!"; }
  else                 { icon = "📚"; message = "Don't give up! Review the topics and try again!"; }

  resultsEl.innerHTML = `
    <span class="results-icon">${icon}</span>
    <h2 class="results-title">Quiz Complete!</h2>
    <div class="score-display">
      <div class="score-fraction">${score} / ${questions.length}</div>
      <div class="score-subtitle">questions correct</div>
    </div>
    <p class="score-message">${message}</p>
    <div class="results-actions">
      <a href="/" class="btn-primary">Home</a>
      <button onclick="location.reload()" class="btn-secondary">Try Again</button>
    </div>
  `;
}

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);

loadQuiz();
