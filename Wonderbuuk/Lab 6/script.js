// Questions Array: Stores questions, options, and correct answer
const questions = [
    {
        question: "Which HTML method is used to find an element by its ID?",
        options: [
            "document.getElementById()",
            "document.queryElement()",
            "document.findId()",
            "document.getById()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which JavaScript function rounds a decimal down to the nearest integer?",
        options: [
            "Math.round()",
            "Math.ceil()",
            "Math.floor()",
            "Math.random()"
        ],
        answer: "Math.floor()"
    },
    {
        question: "Which property is used to change the text color of an HTML element in JS?",
        options: [
            "element.fontColor",
            "element.style.color",
            "element.style.colour",
            "element.textColor"
        ],
        answer: "element.style.color"
    },
    {
        question: "Inside which HTML element do we put JavaScript code?",
        options: [
            "<javascript>",
            "<js>",
            "<scripting>",
            "<script>"
        ],
        answer: "<script>"
    },
    {
        question: "Which function converts a string into an integer?",
        options: [
            "parseInt()",
            "toInteger()",
            "Number.floor()",
            "prompt()"
        ],
        answer: "parseInt()"
    }
];

// Global Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selectedOption = null;

// Randomly shuffles the questions array using the Fisher-Yates algorithm
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = questions[i];
        questions[i] = questions[j];
        questions[j] = temp;
    }
}

// Starts or restarts the quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById("score-display").innerText = score;

    // Hide start/final screens and show quiz section
    document.getElementById("start-section").classList.add("hidden");
    document.getElementById("final-result").classList.add("hidden");
    document.getElementById("live-score").classList.remove("hidden");
    document.getElementById("quiz-section").classList.remove("hidden");

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Sets a countdown timer for each question
function startTimer() {
    clearInterval(timer); // Clear any existing timer
    timeLeft = 15;
    let timerElement = document.getElementById("timer");
    let timerBox = document.getElementById("timer-box");

    timerElement.innerText = timeLeft;
    timerBox.classList.remove("urgent");

    timer = setInterval(function () {
        timeLeft--;
        timerElement.innerText = timeLeft;

        // Turn timer red when 5 seconds or less remain
        if (timeLeft <= 5) {
            timerBox.classList.add("urgent");
        }

        // Handle time running out
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeUp();
        }
    }, 1000);
}

// Displays the current question and its answer options
function displayQuestion() {
    selectedOption = null;
    let currentQ = questions[currentQuestionIndex];

    // Update question counter and text
    document.getElementById("question-counter").innerText =
        "Question " + (currentQuestionIndex + 1) + " of " + questions.length;
    document.getElementById("question-text").innerText = currentQ.question;

    // Reset feedback and buttons
    let feedbackSection = document.getElementById("feedback-section");
    feedbackSection.classList.add("hidden");
    feedbackSection.classList.remove("correct-bg", "incorrect-bg");

    document.getElementById("submit-btn").disabled = true;
    document.getElementById("submit-btn").classList.remove("hidden");
    document.getElementById("next-btn").classList.add("hidden");

    // Generate option buttons dynamically
    let optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    currentQ.options.forEach(function (optionText) {
        let button = document.createElement("button");
        button.className = "option-btn";
        button.innerText = optionText;

        button.onclick = function () {
            selectOption(button, optionText);
        };

        optionsContainer.appendChild(button);
    });
}

// Highlights the user's selected option before submitting
function selectOption(clickedButton, optionText) {
    let allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    clickedButton.classList.add("selected");
    selectedOption = optionText;
    document.getElementById("submit-btn").disabled = false;
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    clearInterval(timer); // Stop timer once submitted
    let currentQ = questions[currentQuestionIndex];
    let feedbackSection = document.getElementById("feedback-section");
    let feedbackText = document.getElementById("feedback-text");
    let allButtons = document.querySelectorAll(".option-btn");

    // Disable all options and highlight the right/wrong choices
    allButtons.forEach(function (btn) {
        btn.disabled = true;
        if (btn.innerText === currentQ.answer) {
            btn.classList.add("correct");
        } else if (btn.innerText === selectedOption && selectedOption !== currentQ.answer) {
            btn.classList.add("incorrect");
        }
    });

    // Show dynamic feedback
    feedbackSection.classList.remove("hidden");
    if (selectedOption === currentQ.answer) {
        score++;
        document.getElementById("score-display").innerText = score;
        feedbackText.innerText = "Correct! Great job.";
        feedbackSection.classList.add("correct-bg");
    } else {
        feedbackText.innerText = "Incorrect! The correct answer is: " + currentQ.answer;
        feedbackSection.classList.add("incorrect-bg");
    }

    // Swap Submit button for Next button
    document.getElementById("submit-btn").classList.add("hidden");
    let nextBtn = document.getElementById("next-btn");
    nextBtn.innerText =
        currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz";
    nextBtn.classList.remove("hidden");
}

// Handles when the countdown hits 0
function handleTimeUp() {
    let currentQ = questions[currentQuestionIndex];
    let allButtons = document.querySelectorAll(".option-btn");

    allButtons.forEach(function (btn) {
        btn.disabled = true;
        if (btn.innerText === currentQ.answer) {
            btn.classList.add("correct");
        }
    });

    let feedbackSection = document.getElementById("feedback-section");
    feedbackSection.classList.remove("hidden");
    feedbackSection.classList.add("incorrect-bg");
    document.getElementById("feedback-text").innerText =
        "Time's up! The correct answer is: " + currentQ.answer;

    document.getElementById("submit-btn").classList.add("hidden");
    let nextBtn = document.getElementById("next-btn");
    nextBtn.innerText =
        currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz";
    nextBtn.classList.remove("hidden");
}

// Moves to the next question or finishes the quiz
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        // End of quiz: hide quiz section and display final score in footer
        clearInterval(timer);
        document.getElementById("quiz-section").classList.add("hidden");
        document.getElementById("live-score").classList.add("hidden");

        let finalResult = document.getElementById("final-result");
        let finalScoreText = document.getElementById("final-score-text");
        let percentage = Math.round((score / questions.length) * 100);

        finalScoreText.innerText =
            "Quiz Completed! Your final score is " + score + " / " + questions.length + " (" + percentage + "%)";
        finalResult.classList.remove("hidden");
    }
}