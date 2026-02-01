// import React from "react";

// import { useState } from "react";

const quizData = [
  {
    id: 1,
    question: "What is react ?",
    options: ["Js Library", "javascript", "java Library", "python Library"],
    answers: "Js Library",
  },
  {
    id: 2,
    question: "What is useState ?",
    options: ["function", "React Hooks", "Components", "props"],
    answers: "React Hook",
  },
  {
    id: 3,
    question: "what is props ?",
    options: [
      "React is properties,which can be pass from parent to child",
      "proprties",
      "java Library",
      "components",
    ],
    answers: "React is properties,which can be pass from parent to child",
  },
];
// const [useState] = React;
const Quiz = () => {
  const [answers, setAnswers] = React.useState(
    Array(quizData.length).fill(null),
  );
  const [score, setScore] = React.useState(0);
  const [submitted,setSubmitted]=React.useState(false)

  console.log(answers);

  const handleChange = (option, index) => {
    // setSelectedOption();
    const newAnswers = [...answers];
    newAnswers[index] = option;
    setAnswers(newAnswers);
  };
  const handleSubmitQuiz = () => {
    let newScore = 0;
    answers.forEach((ele, index) => {
      if (ele === quizData[index].answers) {
        newScore += 1;
      }
      
    });
    setScore(newScore)
    setSubmitted(true)
  };
  console.log(score)
  const handleRestart=()=>{
        setAnswers(Array(quizData.length).fill(null))
        setScore(0);
        setSubmitted(false)
  }
  return (
    <div>
        {!submitted?
        <div>
            {quizData.map((questiondata, index) => {
        return (
          <div key={questiondata.id}>
            <h4>{questiondata.question}</h4>

            {questiondata.options.map((option, i) => {
              return (
                <div key={option + i}>
                  <label>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] == option}
                      onChange={() => handleChange(option, index)}
                    />
                    {option}
                  </label>
                </div>
              );
            })}
          </div>
        );
      })}
      <button onClick={handleSubmitQuiz}>Submit Quiz</button>
      {/* <h4> total score:-{score}</h4> */}
        </div>:(<div>
            <h1>Your Score: {score}</h1>
            <button onClick={handleRestart}>Restart Quiz</button>
        </div>)}
      
    </div>
  );
};
const App = () => {
  return (
    <div>
      <Quiz />
    </div>
  );
};

const reactRoot = ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render(<App />);
