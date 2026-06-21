import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Courses from "./Courses";
import Video from "./Video";
import Quiz from "./Quiz";
import Result from "./Result";
import Certificate from "./Certificate";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/video"
          element={<Video />}
        />

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        <Route
          path="/results"
          element={<Result />}
        />

        <Route
          path="/certificate"
          element={<Certificate />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;