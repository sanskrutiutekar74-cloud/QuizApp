import React, { useState } from "react";

function App() {

  // Questions Array
  const questions = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Rome"],
      correctAnswer: "Paris"
    },
    {
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correctAnswer: "JavaScript"
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      correctAnswer: "Facebook"
    },
    {
      question: "What hook is used for state?",
      options: ["useEffect", "useState", "useRef", "useContext"],
      correctAnswer: "useState"
    },
    {
      question: "React is mainly used for?",
      options: ["Database", "Styling", "Building UI", "Server"],
      correctAnswer: "Building UI"
    }
  ];

  // State to store selected answers
  const [selectedAnswers, setSelectedAnswers] = useState({});

  // State for current question index
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // State for score
  const [score, setScore] = useState(0);

  // State to check if quiz submitted
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Function to handle option select
  const handleOptionClick = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option
    });
  };

  // Function to calculate score
  const handleSubmit = () => {
    let totalScore = 0;

    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        totalScore++;
      }
    });

    setScore(totalScore);
    setIsSubmitted(true);
  };

  // Next Question
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  // Previous Question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>React Quiz App</h1>

      {!isSubmitted ? (
        <div>

          <h2>Question {currentQuestion + 1}</h2>

          <p>{questions[currentQuestion].question}</p>

          {questions[currentQuestion].options.map((option, index) => (
            <div key={index}>
              <button
                onClick={() => handleOptionClick(option)}
                style={{
                  margin: "5px",
                  backgroundColor:
                    selectedAnswers[currentQuestion] === option
                      ? "lightblue"
                      : "white"
                }}
              >
                {option}
              </button>
            </div>
          ))}

          <br />

          <button onClick={handlePrevious}>Previous</button>
          <button onClick={handleNext}>Next</button>

          <br /><br />

          <button onClick={handleSubmit}>Submit Quiz</button>

        </div>
      ) : (
        <div>

          <h2>Your Score: {score} / {questions.length}</h2>

          {questions.map((question, index) => (
            <div key={index}>
              <p><strong>Question {index + 1}:</strong> {question.question}</p>
              <p>Your Answer: {selectedAnswers[index]}</p>
              <p>Correct Answer: {question.correctAnswer}</p>
              <hr />
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default App;