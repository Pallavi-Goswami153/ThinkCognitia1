import { Button } from "@mui/material";
import { useEffect, useMemo } from "react";
import { Link, useHistory } from "react-router-dom";
import { estimateIqFromCorrectCount } from "../../utils/estimateIq";
import { getResultFeedback } from "../../utils/resultFeedback";
import "./Result.css";

const Result = ({ name, score }) => {
  const history = useHistory();
  const iq = useMemo(() => estimateIqFromCorrectCount(score), [score]);
  const feedback = useMemo(() => getResultFeedback(score, iq), [score, iq]);

  useEffect(() => {
    if (!name) {
      history.push("/");
    }
  }, [name, history]);

  return (
    <div className="result">
      <div className="result__stack">
        <div className="result__split">
          <div className="result__card result__card--score">
            <p className="result__eyebrow">Your IQ is ready</p>
            <p className="result__greeting">
              Hi, <strong>{name || "there"}</strong>.
            </p>
            <h1 className="result__iqHeadline">
              Your IQ is{" "}
              <span className="result__iqNumber" aria-live="polite">
                {iq}
              </span>
              .
            </h1>

            <div className="result__stat" role="status">
              <span className="result__stat-label">Correct picks</span>
              <span className="result__stat-value">
                {score} / 10
              </span>
              <p className="result__stat-detail">{feedback.correctSummary}</p>
            </div>
          </div>

          <div className="result__card result__card--insights">
            <section className="result__section" aria-labelledby="result-iq-good">
              <h2 className="result__section-title" id="result-iq-good">
                Is this a good IQ score?
              </h2>
              <p className="result__section-body">{feedback.iqGoodness}</p>
            </section>

            <section className="result__section" aria-labelledby="result-improve">
              <h2 className="result__section-title" id="result-improve">
                Do I need improvement?
              </h2>
              <p className="result__section-body">{feedback.improvement}</p>
            </section>
          </div>
        </div>

        <div className="result__actions">
          <Button
            component={Link}
            to="/"
            variant="contained"
            color="primary"
            size="large"
            className="result__cta"
          >
            Start IQ check again
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Result;
