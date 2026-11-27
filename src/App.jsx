
import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does Docker use to create containers?",
    options: ["Docker Image", "HTML", "CSS", "GitHub"],
    answer: "Docker Image",
  },

  {
    question: "What is use to make development container auto update the page?",
    options: ["Docker Image", "Bind Mount", "CSS", "GitHub"],
    answer: "Bind Mount",
  },

  {
    question: "Which language runs in the browser?",
    options: ["Python", "JavaScript", "C++", "SQL"],
    answer: "JavaScript",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "High Text Machine Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Main Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which command builds a Docker image?",
    options: [
      "docker start",
      "docker stop",
      "docker build",
      "docker delete",
    ],
    answer: "docker build",
  },
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  function handleAnswer(option) {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === question.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setFinished(false);
  }

  return (
    <main className="quiz-page">
      <section className="quiz-card">
        <div className="brand">CDEEQ QUIZ</div>

        {finished ? (
          <div className="result">
            <div className="result-icon">🏆</div>
            <h1>Quiz completed!</h1>
            <p>You scored</p>
            <div className="final-score">
              {score} / {questions.length}
            </div>
            <p className="result-message">
              {score === questions.length
                ? "Perfect score! Excellent work."
                : "Good effort! Keep learning."}
            </p>
            <button className="next-button" onClick={restartQuiz}>
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="quiz-info">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>Score: {score}</span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h1>{question.question}</h1>

            <div className="options">
              {question.options.map((option) => {
                let className = "option";

                if (selectedAnswer !== null && option === question.answer) {
                  className += " correct";
                } else if (option === selectedAnswer) {
                  className += " incorrect";
                }

                return (
                  <button
                    key={option}
                    className={className}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedAnswer !== null}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="feedback">
                {selectedAnswer === question.answer
                  ? "Correct! Well done."
                  : `Incorrect. The correct answer is ${question.answer}.`}
              </div>
            )}

            <button
              className="next-button"
              onClick={nextQuestion}
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1
                ? "See Results"
                : "Next Question"}
            </button>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
