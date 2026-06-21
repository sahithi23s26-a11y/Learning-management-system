import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

function Courses() {

  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getCourses();
  }, []);

  const getCourses = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/courses"
    );

    setCourses(res.data);
  };

  return (
    <div className="courses-container">

      <h1 className="heading">
        Learning Management System
      </h1>

      <div className="course-grid">

        {courses.map((course) => (

          <div
            className="course-card"
            key={course._id}
          >

            <h3>{course.courseName}</h3>

            <p>{course.description}</p>

            <button
              onClick={() =>
                navigate("/video", {
                  state: {
                    course: course.courseName
                  }
                })
              }
            >
              Start Learning
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Courses;