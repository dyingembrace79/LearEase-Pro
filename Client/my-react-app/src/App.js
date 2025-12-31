import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);


  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      setUser(data.user);
      setMessage("Login successful");
      fetchCourses();
    } catch (error) {
      setMessage("Server error");
    }
  };
const fetchCourses = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/courses");
    const data = await response.json();
    setCourses(data);
  } catch (error) {
    console.error("Failed to fetch courses");
  }
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>LearnEase Pro</h1>

      {!user ? (
        <form onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br /><br />

          <button type="submit">Login</button>

          {message && <p>{message}</p>}
        </form>
      ) : (
        <div>
  <h2>Welcome, {user.name}</h2>
  <p>Role: {user.role}</p>
{user.role === "admin" && (
  <div style={{ margin: "20px 0", padding: "10px", border: "1px solid #ccc" }}>
    <h3>Admin Panel</h3>
    <p>You can create and manage courses.</p>
  </div>
)}
{user.role === "faculty" && (
  <div style={{ margin: "20px 0", padding: "10px", border: "1px solid #ccc" }}>
    <h3>Faculty Panel</h3>
    <p>You can update course content.</p>
  </div>
)}
{user.role === "learner" && (
  <div style={{ margin: "20px 0", padding: "10px", border: "1px solid #ccc" }}>
    <h3>Learner View</h3>
    <p>You can browse available courses.</p>
  </div>
)}

  <h3>Available Courses</h3>

  {courses.length === 0 ? (
    <p>No courses available</p>
  ) : (
    <ul>
      {courses.map((course) => (
        <li key={course._id}>
          <strong>{course.title}</strong><br />
          {course.description}<br />
          <em>Instructor: {course.instructor}</em>
        </li>
      ))}
    </ul>
  )}
</div>

      )}
    </div>
  );
}

export default App;

