import { useLocation, useNavigate } from "react-router-dom";

function Video() {

  const location = useLocation();
  const navigate = useNavigate();

  const course = location.state?.course || "JavaScript";

  const videos = {
    JavaScript: "https://www.youtube.com/embed/videoseries?list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW",
    python: "https://www.youtube.com/embed/_uQrJ0TkZlc",
    Java: "https://www.youtube.com/embed/eIrMbAQSU34",
    AIML: "https://www.youtube.com/embed/GwIo3gDZCVQ",
    C: "https://www.youtube.com/embed/KJgsSFOSQv0",
    PHP: "https://www.youtube.com/embed/OK_JCtrrv-c",
    R: "https://www.youtube.com/embed/videoseries?list=PLEiEAq2VkUUKAw0aAJ1W4jpZ1q9LpX4yG",
    CRT: "https://www.youtube.com/embed/videoseries?list=PLod-bbt30yvKEBE8QNsegdsFPO6HG3Sd3",
    "Mern Stack": "https://www.youtube.com/embed/7CqJlxBYj-M",
    "UI/UX": "https://www.youtube.com/embed/c9Wg6Cb_YlU",
    ENGLISH: "https://www.youtube.com/embed/juKd26qkNAw",
   HINDI: "https://www.youtube.com/embed/1lrz11BbqCA",
   TELUGU: "https://www.youtube.com/embed/wQV5eL1ID7A"
  };

  return (
    <div className="video-container">

      <h1>{course}</h1>

      <iframe
        width="800"
        height="450"
        src={videos[course]}
        title="Course Video"
        allowFullScreen
      ></iframe>

      <br /><br />

      <button
        onClick={() =>
          navigate("/quiz", {
            state: { course }
          })
        }
      >
        Take Quiz
      </button>

    </div>
  );
}

export default Video;