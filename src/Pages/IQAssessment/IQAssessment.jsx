import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import Question from "../../Components/Question/Question";
import "./IQAssessment.css";

const IQAssessment = ({ name, questions, score, setScore, setQuestions }) => {
  const [options, setOptions] = useState();
  const [currQues, setCurrQues] = useState(0);

  useEffect(() => {
    setOptions(
      questions &&
        handleShuffle([
          questions[currQues]?.correct_answer,
          ...questions[currQues]?.incorrect_answers,
        ])
    );
  }, [currQues, questions]);

  const handleShuffle = (options) => {
    return options.sort(() => Math.random() - 0.5);
  };

  return (
    <div className="iq-assessment">
      <span className="subtitle">{name}, we’re calculating your IQ</span>

      {questions ? (
        <>
          <div className="iq-assessment-meta">
            <span>{questions[currQues].category}</span>
            <span>Factored into your IQ so far: {score} / 10</span>
          </div>
          <Question
            currQues={currQues}
            setCurrQues={setCurrQues}
            questions={questions}
            options={options}
            correct={questions[currQues]?.correct_answer}
            score={score}
            setScore={setScore}
            setQuestions={setQuestions}
          />
        </>
      ) : (
        <div className="iq-assessment__loading">
          <CircularProgress color="primary" size={56} thickness={4} />
          <span>Getting your IQ items ready…</span>
        </div>
      )}
    </div>
  );
};

export default IQAssessment;
