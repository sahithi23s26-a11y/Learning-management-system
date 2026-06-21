import { useLocation } from "react-router-dom";
import "./index.css";

function Certificate() {

  const location = useLocation();

  const studentName =
    location.state?.studentName || "Student";

  const course =
    location.state?.course || "Course";

  const score =
    location.state?.score || 0;

  return (
    <div className="certificate-container">

      <div className="certificate-card">

        <h1>🏆 Certificate of Completion</h1>

        <p>This certificate is proudly presented to</p>

        <h2>{studentName}</h2>

        <p>for successfully completing the course</p>

        <h3>{course}</h3>

        <p>with a score of</p>

        <h2>{score}</h2>

        <br />

        <p>Date: {new Date().toLocaleDateString()}</p>

        <br />

        <h4>Learning Management System</h4>

      </div>

    </div>
  );
}

export default Certificate;