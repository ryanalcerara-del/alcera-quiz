const topicList = document.getElementById("topicList");
const quizContainer = document.getElementById("quizContainer");
const searchInput = document.getElementById("searchTopic");

let wrongAnswers = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 20;
let topicTimeLimit = 20;

// Display Topics
function displayTopics(filter = "") {
  topicList.innerHTML = "";
  quizContainer.innerHTML = "";

  quizDatabase
    .filter(t => t.topic.toLowerCase().includes(filter.toLowerCase()))
    .forEach(topic => {
      const btn = document.createElement("button");
      btn.textContent = topic.topic;
      btn.onclick = () => startQuiz(topic);
      topicList.appendChild(btn);
    });
}

searchInput.addEventListener("input", e => {
  displayTopics(e.target.value);
});
displayTopics();

// Start Quiz
function startQuiz(topicData) {
  currentQuestions = shuffle([...topicData.questions]);
  topicTimeLimit = topicData.timeLimit;
  currentIndex = 0;
  score = 0;
  wrongAnswers = [];
  topicList.innerHTML = "";
  loadQuestion();
}

// Load Questions
function loadQuestion() {
  if (currentIndex >= currentQuestions.length) {
    finishQuiz();
    return;
  }

  timeLeft = topicTimeLimit;
  const currentQ = currentQuestions[currentIndex];

  let questionImageHTML = "";
  let answerSection = "";

  // Show question image if exists
  if (currentQ.image) {
    questionImageHTML = `
      <img src="${currentQ.image}" class="question-img">
    `;
  }

  // IMAGE-ONLY TOPIC
  if (currentQ.imageChoices) {

  const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  // Make a copy and shuffle choices
  const shuffledChoices = shuffle([...currentQ.imageChoices]);

  answerSection = `
    <div class="image-grid">
      ${shuffledChoices.map((choice, index) => `
        <button 
          class="image-choice-btn"
          data-choice="${choice}"
          onclick="submitImageChoice(this)"
        >
          <img src="${choice}" class="choice-img">
          <div class="choice-label">${labels[index]}</div>
        </button>
      `).join("")}
    </div>
  `;
}

  // TEXT CHOICES
  else if (currentQ.choices) {
    answerSection = currentQ.choices.map(choice => `
      <button onclick="submitChoice('${choice}')">${choice}</button>
    `).join("");
  }

  // TYPING ANSWER
  else {
    answerSection = `
      <input type="text" id="answerInput" placeholder="Type answer..." />
      <button onclick="submitAnswer()">Submit</button>
    `;
  }

  quizContainer.innerHTML = `
    <h3>${currentQ.question}</h3>
    ${questionImageHTML}
    <div class="timer">Time: <span id="time">${timeLeft}</span>s</div>
    ${answerSection}
    <p>Score: ${score} / ${currentQuestions.length}</p>
  `;

  startTimer();
}

// Timer
function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);

      wrongAnswers.push({
        question: currentQuestions[currentIndex].question,
        correct: currentQuestions[currentIndex].answer,
        yourAnswer: "Time Ran Out"
      });

      nextQuestion();
    }
  }, 1000);
}

// Submit Answer
function submitAnswer() {
  clearInterval(timer);

  if (!currentQuestions[currentIndex]) return;

  const input = document.getElementById("answerInput");
  const userAnswer = input ? input.value.trim().toLowerCase() : "";

  const correctAnswer = currentQuestions[currentIndex].answer;

  if (userAnswer === correctAnswer) {
    score++;
  } else {
    wrongAnswers.push({
      question: currentQuestions[currentIndex].question,
      correct: correctAnswer,
      yourAnswer: userAnswer || "No Answer"
    });
  }

  nextQuestion();
}

// Submit Choice
function submitChoice(selectedChoice) {
  clearInterval(timer);

  const correctAnswer = currentQuestions[currentIndex].answer;

  if (selectedChoice.toLowerCase() === correctAnswer.toLowerCase()) {
    score++;
  } else {
    wrongAnswers.push({
      question: currentQuestions[currentIndex].question,
      correct: correctAnswer,
      yourAnswer: selectedChoice
    });
  }

  nextQuestion();
}

function submitImageChoice(button) {
  clearInterval(timer);

  const selectedChoice = button.dataset.choice;
  const correctAnswer = currentQuestions[currentIndex].answer;

  const allButtons = document.querySelectorAll(".image-choice-btn");
  allButtons.forEach(btn => btn.disabled = true);

  if (selectedChoice === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");

    allButtons.forEach(btn => {
      if (btn.dataset.choice === correctAnswer) {
        btn.classList.add("correct");
      }
    });

    wrongAnswers.push({
      question: currentQuestions[currentIndex].question,
      correct: correctAnswer,
      yourAnswer: selectedChoice
    });
  }

  setTimeout(() => {
    nextQuestion();
  }, 1000);
}

// Next Question
function nextQuestion() {
  currentIndex++;
  loadQuestion();
}

// Finish Quiz
function finishQuiz() {
  let wrongListHTML = "";

  if (wrongAnswers.length > 0) {
    wrongListHTML = `
    <h3 style="color:red;">YOU ARE BOBO! 😜😂</h3>
      <h3>Review Your Mistakes:</h3>
      <div style="max-height:200px; overflow:auto; text-align:left;">
        ${wrongAnswers.map(item => `
          <div style="margin-bottom:15px;">
            <strong>Question:</strong> ${item.question}<br>
            <strong>Your Answer:</strong> ${item.yourAnswer}<br>
            <strong style="color:green;">Correct Answer:</strong> ${item.correct}
          </div>
        `).join("")}
      </div>
    `;
  } else {
    wrongListHTML = `<h3 style="color:green;">YOU ARE NOT VOVO! 😎🎉</h3>`;
  }

  quizContainer.innerHTML = `
    <h2>Finished</h2>
    <p>Score: ${score} / ${currentQuestions.length}</p>
    ${wrongListHTML}
    <button onclick="location.reload()">Back to Topics</button>
  `;
}

// Shuffle
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Register Service Worker 
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log("Service Worker Registered"))
    .catch(err => console.log("SW registration failed:", err));
}
