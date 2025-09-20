// quiz data
const questions = [
  {
    question: "What's the capital of India?",
    answers: [
      { text: "Mumbai", isCorrect: false },
      { text: "Kolkata", isCorrect: false },
      { text: "Chennai", isCorrect: false },
      { text: "New Delhi", isCorrect: true },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Mars", isCorrect: true },
      { text: "Venus", isCorrect: false },
      { text: "Jupiter", isCorrect: false },
      { text: "Saturn", isCorrect: false },
    ],
  },
  {
    question: "Which language is used for web apps?",
    answers: [
      { text: "Python", isCorrect: false },
      { text: "C++", isCorrect: false },
      { text: "JavaScript", isCorrect: true },
      { text: "Java", isCorrect: false },
    ],
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Colorful Style Sheets", isCorrect: false },
      { text: "Cascading Style Sheets", isCorrect: true },
      { text: "Computer Style Sheets", isCorrect: false },
      { text: "Creative Style Sheets", isCorrect: false },
    ],
  },
  {
    question: "Who developed JavaScript?",
    answers: [
      { text: "Microsoft", isCorrect: false },
      { text: "Sun Microsystems", isCorrect: false },
      { text: "Netscape", isCorrect: true },
      { text: "Oracle", isCorrect: false },
    ],
  },
];

// DOM elements
const startScreen = document.getElementById("start-screen");
const startButton = document.querySelector(".start-button");
const questionScreen = document.getElementById("questions-screen");
const currentQuestionNumber = document.querySelector(".current-question-index");
const totalQuestionLength = document.querySelector(".total-questions-length");
const scoreText = document.querySelector(".score");
const currentQuestionEl = document.querySelector(".question");
const optionButtons = document.querySelectorAll(".option");
const progress = document.getElementById("progress");
const resultScreen = document.getElementById("result-screen");
const resultScore = document.querySelector("#result-screen span:first-child");
const resultTotal = document.querySelector("#result-screen span:last-child");
const restartButton = document.querySelector(".restart-button");
const resultMessage = document.querySelector(".result-message");

let currentQuestionIndex = 0;
let score = 0;

// Initialize total questions
totalQuestionLength.textContent = questions.length;

// Start quiz
startButton.addEventListener("click", () => {
  startScreen.classList.remove("active");
  questionScreen.classList.add("active");
  showQuestion();
});

// Show question
const showQuestion = () => {
  const q = questions[currentQuestionIndex];
  currentQuestionEl.textContent = q.question;
  optionButtons.forEach((btn, i) => {
    btn.textContent = q.answers[i].text;
    btn.dataset.correct = q.answers[i].isCorrect; // store correct info
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
  currentQuestionNumber.textContent = currentQuestionIndex + 1;
  scoreText.textContent = score;
  progress.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;
};

// Handle option click
optionButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const isCorrect = e.target.dataset.correct === "true";
    if (isCorrect) {
      e.target.classList.add("correct");
      score++;
    } else {
      e.target.classList.add("wrong");
    }

    optionButtons.forEach((b) => (b.disabled = true));

    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    }, 500);
  });
});

// Show result
const showResult = () => {
  questionScreen.classList.remove("active");
  resultScreen.classList.add("active");
  resultScore.textContent = score;
  if (score <= 1) {
    resultMessage.textContent = "Oops! You need more practice.";
  } else if (score <= 4) {
    resultMessage.textContent = "Good job! You can do even better. ";
  } else {
    resultMessage.textContent = "Excellent! You’re a quiz master! ";
  }

  resultTotal.textContent = questions.length;
  progress.style.width = `100%`;
};

// Restart quiz
restartButton.addEventListener("click", () => {
  score = 0;
  currentQuestionIndex = 0;
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});
