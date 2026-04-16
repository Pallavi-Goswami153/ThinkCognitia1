import axios from "axios";
import { useState } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { normalizeTriviaResults } from "./utils/normalizeTriviaResults";
import "./App.css";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Home from "./Pages/Home/Home";
import IQAssessment from "./Pages/IQAssessment/IQAssessment";
import Result from "./Pages/Result/Result";

function App() {
  const [questions, setQuestions] = useState();
  const [name, setName] = useState();
  const [score, setScore] = useState(0);

  const fetchQuestions = async (category = "", difficulty = "") => {
    const { data } = await axios.get(
      `https://opentdb.com/api.php?amount=10${
        category && `&category=${category}`
      }${difficulty && `&difficulty=${difficulty}`}&type=multiple`
    );

    const normalized = normalizeTriviaResults(data.results);
    setQuestions(normalized);
    return normalized;
  };

  return (
    <BrowserRouter>
      <div className="layout">
        <div className="app">
          <Header />
          <main className="app__main">
            <Switch>
              <Route path="/" exact>
                <Home
                  name={name}
                  setName={setName}
                  fetchQuestions={fetchQuestions}
                />
              </Route>
              <Route path="/iq-assessment">
                <IQAssessment
                  name={name}
                  questions={questions}
                  score={score}
                  setScore={setScore}
                  setQuestions={setQuestions}
                />
              </Route>
              <Route path="/result">
                <Result name={name} score={score} />
              </Route>
            </Switch>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
