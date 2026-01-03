import { useEffect, useState } from "react";
import Home from "./pages/public/Home";


function App() {
  // -----------------------
  // Auth state
  // -----------------------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const userId = user?._id || user?.id;
  const [showLogin, setShowLogin] = useState(false);
  const [publicPage, setPublicPage] = useState("home"); // home | courses | news | contact



  // -----------------------
  // Courses state
  // -----------------------
  const [courses, setCourses] = useState([]);
  const [editingCourseId, setEditingCourseId] = useState(null);

  // Course form fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructor, setInstructor] = useState("");
  const [status, setStatus] = useState("draft");

  // -----------------------
  // API helpers
  // -----------------------
  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/courses");
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
      setCourses([]);
    }
  };

  // Load published courses on first load (public endpoint)
  useEffect(() => {
    fetchCourses();
  }, []);

  // -----------------------
  // Auth actions
  // -----------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data?.message || "Login failed");
        setPassword(""); //clear password field
        return;
      }

      setUser(data.user);
      setMessage("Login successful");
      fetchCourses();
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Server error");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setEmail("");
    setPassword("");
    setMessage("");
    setEditingCourseId(null);

    // Reset course form
    setTitle("");
    setDescription("");
    setInstructor("");
    setStatus("draft");
  };

  // -----------------------
  // Admin CRUD actions
  // -----------------------
  const handleEditClick = (course) => {
    setEditingCourseId(course._id);
    setTitle(course.title || "");
    setDescription(course.description || "");
    setInstructor(course.instructor || "");
    setStatus(course.status || "draft");
  };

  const handleCancelEdit = () => {
    setEditingCourseId(null);
    setTitle("");
    setDescription("");
    setInstructor("");
    setStatus("draft");
  };

  const handleCreateOrUpdateCourse = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("You must be logged in.");
      return;
    }

    const url = editingCourseId
      ? `http://localhost:5000/api/courses/${editingCourseId}`
      : "http://localhost:5000/api/courses";

    const method = editingCourseId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          userid: userId // must match backend authenticateUser middleware
        },
        body: JSON.stringify({ title, description, instructor, status })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Operation failed");
        return;
      }

      handleCancelEdit();
      await fetchCourses();
      alert(editingCourseId ? "Course updated" : "Course created");
    } catch (err) {
      console.error("Create/Update error:", err);
      alert("Server error");
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!userId) {
      alert("You must be logged in.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: "DELETE",
        headers: {
          userid: userId // must match backend authenticateUser middleware
        }
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        alert(data?.message || "Failed to delete course");
        return;
      }

      await fetchCourses();
      alert("Course deleted");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error");
    }
  };

  // -----------------------
  // UI
  // -----------------------
 
 // -----------------------
// Public homepage flow
// -----------------------

const resetLoginForm = () => {
  setEmail("");
  setPassword("");
  setMessage("");
};


if (!user && !showLogin) {
  return (
    <Home
      publicPage={publicPage}
      onNavigate={(page) => setPublicPage(page)}
      onLoginClick={() => {resetLoginForm();
        setShowLogin(true);
      }}
      courses={courses}
    />
  );
}


if (!user && showLogin) {
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => {setShowLogin(false);
      resetLoginForm();}} style={{ marginBottom: 12 }}>
        ← Back to Home
      </button>

      <h1>LearnEase Pro</h1>

      <form onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <br />

        <button type="submit">Login</button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

 
 
 return (
  <div style={{ padding: "20px" }}>
    <h1>LearnEase Pro</h1>

    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>
      <button onClick={handleLogout}>Logout</button>

      {user.role === "admin" && (
        <div style={{ border: "1px solid #ccc", padding: "15px", margin: "20px 0" }}>
          <h3>{editingCourseId ? "Edit Course" : "Admin Panel – Create Course"}</h3>

          <form onSubmit={handleCreateOrUpdateCourse}>
            <input
              type="text"
              placeholder="Course Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <br />
            <br />

            <textarea
              placeholder="Course Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <br />
            <br />

            <input
              type="text"
              placeholder="Instructor Name"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              required
            />
            <br />
            <br />

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <br />
            <br />

            <button type="submit">
              {editingCourseId ? "Update Course" : "Create Course"}
            </button>

            {editingCourseId && (
              <>
                {" "}
                <button type="button" onClick={handleCancelEdit}>
                  Cancel
                </button>
              </>
            )}
          </form>
        </div>
      )}

      <h3>Available Courses</h3>

      {courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course._id} style={{ marginBottom: "15px" }}>
              <strong>{course.title}</strong>
              <br />
              {course.description}
              <br />
              <em>Instructor: {course.instructor}</em>

              {user.role === "admin" && (
                <div style={{ marginTop: "8px" }}>
                  <button type="button" onClick={() => handleEditClick(course)}>
                    Edit
                  </button>{" "}
                  <button type="button" onClick={() => handleDeleteCourse(course._id)}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);
}

export default App;
