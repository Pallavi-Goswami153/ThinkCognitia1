import { Button } from "@mui/material";
import { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import "./Question.css";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const Question = ({
  currQues,
  setCurrQues,
  questions,
  options,
  correct,
  setScore,
  score,
  setQuestions,
}) => {
  const [selected, setSelected] = useState();
  const [error, setError] = useState(false);

  const history = useHistory();

  const handleSelect = (i) => {
    if (selected === i && selected === correct) return "select";
    else if (selected === i && selected !== correct) return "wrong";
    else if (i === correct) return "select";
  };

  const handleCheck = (i) => {
    setSelected(i);
    if (i === correct) setScore(score + 1);
    setError(false);
  };

  const handleNext = () => {
    if (currQues > 8) {
      history.push("/result");
    } else if (selected) {
      setCurrQues(currQues + 1);
      setSelected();
    } else setError("Pick an answer so we can keep calculating your IQ.");
  };

  const handleQuit = () => {
    setCurrQues(0);
    setQuestions();
  };

  return (
    <div className="question">
      <p className="question__progress">
        {currQues + 1} of {questions.length} toward your IQ
      </p>

      <div className="singleQuestion">
        <h2 className="question__prompt">{questions[currQues].question}</h2>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <div className="options">
          {options &&
            options.map((i) => (
              <button
                type="button"
                className={`singleOption ${selected && handleSelect(i)}`}
                key={i}
                onClick={() => handleCheck(i)}
                disabled={selected}
              >
                {i}
              </button>
            ))}
        </div>
        <div className="controls">
          <Button
            component={Link}
            to="/"
            variant="outlined"
            color="inherit"
            size="large"
            onClick={() => handleQuit()}
            sx={{
              borderColor: "rgba(148, 163, 184, 0.6)",
              color: "var(--text-h)",
              "&:hover": {
                borderColor: "var(--accent)",
                backgroundColor: "var(--accent-soft)",
              },
            }}
          >
            Stop
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleNext}
          >
            {currQues > 8 ? "Show my IQ" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Question;
