import { Button, MenuItem, TextField } from "@mui/material";
import { useState } from "react";
import { useHistory } from "react-router-dom";
import homeBanner from "../../assets/istockphoto-2049011997-612x612.jpg";
import homeFallback from "../../assets/home-hero.svg";
import ErrorMessage from "../../Components/ErrorMessage/ErrorMessage";
import Categories from "../../Data/Categories";
import "./Home.css";

const Home = ({ name, setName, fetchQuestions }) => {
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [error, setError] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const history = useHistory();

  const handleSubmit = async () => {
    if (!category || !difficulty || !name) {
      setError(true);
      return;
    }
    setError(false);
    setLoadError(false);
    try {
      await fetchQuestions(category, difficulty);
      history.push("/iq-assessment");
    } catch (e) {
      setLoadError(true);
    }
  };

  return (
    <div className="content">
      <div className="settings">
        <div className="home-card">
          <span className="home-card__title">IQ readout</span>
          <p className="home-card__hint">
            Add your name, choose a topic and difficulty, then answer 10
            quick picks. ThinkCognitia turns your replies into an IQ reading.
          </p>
          <div className="settings__select">
            {error && (
              <ErrorMessage>
                Please add your name, category, and difficulty so we can
                calculate your IQ.
              </ErrorMessage>
            )}
            {loadError && (
              <ErrorMessage>
                We could not load your IQ items. Check your connection and try
                again.
              </ErrorMessage>
            )}
            <TextField
              fullWidth
              label="Your name"
              variant="outlined"
              placeholder="We’ll greet you when your IQ is ready"
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              fullWidth
              select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              variant="outlined"
            >
              {Categories.map((cat) => (
                <MenuItem key={cat.category} value={cat.value}>
                  {cat.category}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              select
              label="Difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              variant="outlined"
            >
              <MenuItem key="Easy" value="easy">
                Easy
              </MenuItem>
              <MenuItem key="Medium" value="medium">
                Medium
              </MenuItem>
              <MenuItem key="Hard" value="hard">
                Hard
              </MenuItem>
            </TextField>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleSubmit}
            >
              Start IQ check
            </Button>
          </div>
        </div>
      </div>
      <img
        src={homeBanner}
        className="banner"
        alt=""
        role="presentation"
        onError={(e) => {
          if (e.currentTarget.dataset.fallbackApplied === "1") return;
          e.currentTarget.dataset.fallbackApplied = "1";
          e.currentTarget.src = homeFallback;
        }}
      />
    </div>
  );
};

export default Home;
