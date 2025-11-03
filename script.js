const quizData = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language"], answer: 0 },
  { question: "Which language runs in a web browser?", options: ["Python", "C", "JavaScript"], answer: 2 },
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheet"], answer: 0 },
  { question: "Inside which HTML element do we put JavaScript?", options: ["<script>", "<js>", "<javascript>"], answer: 0 },
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const timeEl = document.getElementById("time");
const historyList = document.getElementById("history-list");

// 🕒 Timer function
function startTimer() {
  timeLeft = 15;
  timeEl.textContent = timeLeft;
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

// 📋 Show question
function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  answersEl.innerHTML = "";
  current.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(index);
    answersEl.appendChild(btn);
  });
  startTimer();
}

function selectAnswer(index) {
  const correct = quizData[currentQuestion].answer;
  if (index === correct) score++;
  nextQuestion();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `${score}/${quizData.length}`;
  saveScore(score);
  showHistory();
  clearInterval(timer);
}

function restartQuiz() {
  score = 0;
  currentQuestion = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
}

function saveScore(score) {
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  const time = new Date().toLocaleString();
  history.push({ score, date: time });
  localStorage.setItem("quizHistory", JSON.stringify(history));
}

function showHistory() {
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  historyList.innerHTML = "";
  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.date} - Score: ${item.score}`;
    historyList.appendChild(li);
  });
}

nextBtn.onclick = nextQuestion;
restartBtn.onclick = restartQuiz;

loadQuestion();
