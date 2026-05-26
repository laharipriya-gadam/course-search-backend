import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [keyword, setKeyword] = useState("");
  const [courses, setCourses] = useState([]);st [searched, setSearched] = useState(false);

  // Load all courses when page opens
  useEffect(() => {
    fetchAllCourses();
  }, []);

  // Fetch all courses
  const fetchAllCourses = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8082/api/courses/all"
      );

      setCourses(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // Search courses
  const searchCourses = async () => {

    try {

      const response = await axios.get(
        `http://localhost:8082/api/courses/search?keyword=${keyword}`
      );

      setCourses(response.data);
      setSearched(true);

    } catch (error) {

      console.error(error);
    }
  };

  // Suggested search keywords
  const suggestions = [
    "React",
    "Java",
    "Python",
    "AWS",
    "AI",
    "Docker"
  ];

  return (

    <div className="container">

      {/* Welcome Section */}

      <div className="hero-section">

        <h1>Finchtalk LMS Platform</h1>

        <p>
          Learn industry-ready skills in
          Frontend, Backend, Cloud,
          Artificial Intelligence and DevOps.
        </p>

      </div>

      {/* Categories */}

      <h2>Popular Categories</h2>

      <div className="categories">

        <span>Frontend</span>
        <span>Backend</span>
        <span>Cloud</span>
        <span>AI</span>
        <span>DevOps</span>

      </div>

      {/* Search Section */}

      <h2>Search Courses</h2>

      <input
        type="text"
        placeholder="Search courses like React, AWS, AI..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button onClick={searchCourses}>
        Search
      </button>

      <button onClick={fetchAllCourses}>
        View All Courses
      </button>

      {/* Suggested Keywords */}

      <div className="suggestions">

        <p>Popular Searches:</p>

        {suggestions.map((item, index) => (

          <button
            key={index}
            onClick={() => setKeyword(item)}
          >
            {item}
          </button>
        ))}

      </div>

      {/* Course Section */}

      <h2>Available Courses</h2>

      <div className="course-list">

        {courses.length > 0 ? (

          courses.map((course, index) => (

            <div className="course-card" key={index}>

              <h3>{course.courseName}</h3>

              <p>
                <b>Category:</b> {course.category}
              </p>

              <p>
                <b>Level:</b> {course.level}
              </p>

              <p>
                <b>Duration:</b> {course.duration}
              </p>

              <p>
                <b>Description:</b> {course.description}
              </p>

              <p>
                <b>Recommended For:</b>
                {" "}
                {course.recommendedFor}
              </p>

            </div>
          ))

        ) : searched ? (

          <div className="no-course">

            <h3>No matching courses found</h3>

            <p>
              Try searching for:
              React, Java, Python, AWS, AI
            </p>

          </div>

        ) : null}

      </div>

    </div>
  );
}

export default App;
