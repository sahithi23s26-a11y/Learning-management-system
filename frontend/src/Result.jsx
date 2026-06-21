import { useLocation, useNavigate } from "react-router-dom";
import "./index.css";

function Result() {

  const location = useLocation();
  const navigate = useNavigate();

  const studentName =
    location.state?.studentName ||
    localStorage.getItem("studentName") ||
    "Student";

  const score = location.state?.score || 1;
  const total = location.state?.total || 1;
  const course = location.state?.course || "Course";

  const status = score >= total / 2 ? "Pass" : "Fail";

  return (
    <div className="result-card">

      <h2>Quiz Result</h2>

      <p>
        Student Name : <strong>{studentName}</strong>
      </p>

      <p>
        Score : <strong>{score} / {total}</strong>
      </p>

      <p>
        Status : <strong>{status}</strong>
      </p>

      <br />

      <button
        className="submit-btn"
        onClick={() =>
          navigate("/certificate", {
            state: {
              studentName,
              course,
              score,
              total
            }
          })
        }
      >
        Get Certificate
      </button>

    </div>
  );

}

export default Result;