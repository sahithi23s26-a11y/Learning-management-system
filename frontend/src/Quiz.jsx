import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./index.css";

function Quiz() {

  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const selectedCourse = location.state?.course;

  useEffect(() => {

    const loadQuestions = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/quizzes"
        );

        const filteredQuestions = res.data.filter(
          (q) =>
            q.courseName &&
            selectedCourse &&
            q.courseName.toLowerCase() ===
            selectedCourse.toLowerCase()
        );

        setQuestions(filteredQuestions);

      } catch (error) {

        console.log(error);

      }

    };

    loadQuestions();

  }, [selectedCourse]);

  const checkAnswer = (selected, correct) => {

    if (selected === correct) {

      alert("✅ Correct Answer");

      setScore((prev) => prev + 1);

    } else {

      alert("❌ Wrong Answer");

    }

  };

  const submitQuiz = () => {

    const studentName =
      localStorage.getItem("studentName") || "Student";

    navigate("/results", {
      state: {
        studentName,
        score,
        total: questions.length,
        course: selectedCourse
      }
    });

  };

  return (

    <div className="courses-container">

      <h1 className="heading">
        {selectedCourse} Quiz
      </h1>

      {questions.length === 0 ? (

        <h3
          style={{
            color: "white",
            textAlign: "center"
          }}
        >
          No Questions Available
        </h3>

      ) : (

        questions.map((q) => (

          <div
            className="quiz-card"
            key={q._id}
          >

            <h3>{q.question}</h3>

            <div
              className="quiz-option"
              onClick={() =>
                checkAnswer(
                  q.option1,
                  q.answer
                )
              }
            >
              A. {q.option1}
            </div>

            <div
              className="quiz-option"
              onClick={() =>
                checkAnswer(
                  q.option2,
                  q.answer
                )
              }
            >
              B. {q.option2}
            </div>

            <div
              className="quiz-option"
              onClick={() =>
                checkAnswer(
                  q.option3,
                  q.answer
                )
              }
            >
              C. {q.option3}
            </div>

            <div
              className="quiz-option"
              onClick={() =>
                checkAnswer(
                  q.option4,
                  q.answer
                )
              }
            >
              D. {q.option4}
            </div>

          </div>

        ))

      )}

      <div
        style={{
          textAlign: "center",
          marginTop: "20px"
        }}
      >

        <button
          className="submit-btn"
          onClick={submitQuiz}
        >
          Submit Quiz
        </button>

      </div>

    </div>

  );

}

export default Quiz;