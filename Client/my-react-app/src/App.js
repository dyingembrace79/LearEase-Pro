// src/App.js
import { useEffect, useState } from "react";
import Home from "./pages/public/Home";
import "./App.css";

function App() {
  // -----------------------
  // Auth state
  // -----------------------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const userId = user?._id || user?.id;

  // Public auth flow
  const [showLogin, setShowLogin] = useState(false);
  const [publicPage, setPublicPage] = useState("home"); // home | courses | news | contact

  // Auth modes
  const [authMode, setAuthMode] = useState("login"); // login | signup | forgot | reset

  // Signup fields
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // Forgot/reset fields
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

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
  // Access Requests (Admin/Faculty)
  // -----------------------
  const [accessRequests, setAccessRequests] = useState([]);
  const [requestsMessage, setRequestsMessage] = useState("");

  // -----------------------
  // Helpers
  // -----------------------
  const resetLoginForm = () => {
    setEmail("");
    setPassword("");
    setMessage("");
    setAuthMode("login");

    setForgotEmail("");
    setResetToken("");
    setNewPassword("");

    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
  };

  const resetCourseForm = () => {
    setEditingCourseId(null);
    setTitle("");
    setDescription("");
    setInstructor("");
    setStatus("draft");
  };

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

  const requestCourseAccess = async (courseId) => {
    if (!userId) {
      alert("Please login first.");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/courses/${courseId}/request-access`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            userid: userId
          },
          body: JSON.stringify({ note: "" })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Failed to request access");
        return;
      }

      alert("Access request submitted ✅");
    } catch (err) {
      console.error("Request access error:", err);
      alert("Server error");
    }
  };

  const fetchAccessRequests = async () => {
    if (!userId) return;

    try {
      const res = await fetch(
        "http://localhost:5000/api/courses/access-requests?status=pending",
        { headers: { userid: userId } }
      );

      const data = await res.json();

      if (!res.ok) {
        setRequestsMessage(data?.message || "Failed to load requests");
        setAccessRequests([]);
        return;
      }

      setRequestsMessage("");
      setAccessRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch access requests error:", err);
      setRequestsMessage("Server error loading requests");
      setAccessRequests([]);
    }
  };

  const updateAccessRequest = async (requestId, newStatus) => {
    if (!userId) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/courses/access-requests/${requestId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            userid: userId
          },
          body: JSON.stringify({ status: newStatus })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Failed to update request");
        return;
      }

      // Remove from UI (it’s no longer pending)
      setAccessRequests((prev) => prev.filter((r) => r._id !== requestId));
    } catch (err) {
      console.error("Update request error:", err);
      alert("Server error");
    }
  };

  // -----------------------
  // Effects
  // -----------------------
  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (user && (user.role === "admin" || user.role === "faculty")) {
      fetchAccessRequests();
    } else {
      setAccessRequests([]);
      setRequestsMessage("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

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
        setPassword("");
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

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data?.message || "Registration failed");
        return;
      }

      setMessage("Registration successful ✅ Please log in.");
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setAuthMode("login");
    } catch (err) {
      console.error("Signup error:", err);
      setMessage("Server error");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forgotEmail })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data?.message || "Failed to request reset");
        return;
      }

      // Demo behavior: backend returns a token
      if (data.resetToken) {
        setResetToken(data.resetToken);
        setAuthMode("reset");
        setMessage("Reset token generated (demo). Enter a new password.");
      } else {
        setMessage(data?.message || "If the email exists, reset instructions will be sent.");
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      setMessage("Server error");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: resetToken, newPassword })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data?.message || "Reset failed");
        return;
      }

      setMessage("Password reset ✅ Please log in.");
      setNewPassword("");
      setResetToken("");
      setAuthMode("login");
    } catch (err) {
      console.error("Reset password error:", err);
      setMessage("Server error");
    }
  };

  const handleLogout = () => {
    setUser(null);
    resetLoginForm();
    resetCourseForm();

    setAccessRequests([]);
    setRequestsMessage("");

    setShowLogin(false);
    setPublicPage("home");
  };

  // -----------------------
  // Admin/Faculty CRUD actions
  // -----------------------
  const handleEditClick = (course) => {
    setEditingCourseId(course._id);
    setTitle(course.title || "");
    setDescription(course.description || "");
    setInstructor(course.instructor || "");
    setStatus(course.status || "draft");
  };

  const handleCancelEdit = () => {
    resetCourseForm();
  };

  const handleCreateOrUpdateCourse = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("You must be logged in.");
      return;
    }

    // Faculty cannot create — only update existing
    if (user?.role === "faculty" && !editingCourseId) {
      alert("Faculty can only edit existing courses. Click Edit on a course first.");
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
          userid: userId
        },
        body: JSON.stringify({ title, description, instructor, status })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Operation failed");
        return;
      }

      resetCourseForm();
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

    // Admin-only delete (UI also enforces this)
    if (user?.role !== "admin") {
      alert("Only admins can delete courses.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: "DELETE",
        headers: { userid: userId }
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
  // Public homepage flow
  // -----------------------
  if (!user && !showLogin) {
    return (
      <Home
        publicPage={publicPage}
        onNavigate={(page) => setPublicPage(page)}
        onLoginClick={() => {
          resetLoginForm();
          setShowLogin(true);
        }}
        courses={courses}
      />
    );
  }

  // Auth screen
  if (!user && showLogin) {
    return (
      <div className="authWrap">
        <div className="authCard">
          <div className="authTop">
            <div className="brand">
              LearnEase <span>Pro</span>
            </div>
            <button
              className="btn btnSoft"
              onClick={() => {
                setShowLogin(false);
                resetLoginForm();
                setAuthMode("login");
              }}
              type="button"
            >
              ← Home
            </button>
          </div>

          {/* LOGIN */}
          {authMode === "login" && (
            <form onSubmit={handleLogin}>
              <h2 className="authTitle">Welcome back</h2>
              <p className="authSub">Log in to access your dashboard.</p>

              <input
                className="field"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div style={{ height: 10 }} />

              <input
                className="field"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div style={{ height: 12 }} />

              <button className="btn btnDark" type="submit" style={{ width: "100%" }}>
                Login
              </button>

              <div className="authLinks">
                <button
                  className="linkBtn"
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setAuthMode("signup");
                  }}
                >
                  Create account
                </button>
                <button
                  className="linkBtn"
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setAuthMode("forgot");
                  }}
                >
                  Forgot password?
                </button>
              </div>

              {message && <div className="msg">{message}</div>}
            </form>
          )}

          {/* SIGNUP */}
          {authMode === "signup" && (
            <form onSubmit={handleSignup}>
              <h2 className="authTitle">Create your learner account</h2>
              <p className="authSub">Registration is public for learners only.</p>

              <input
                className="field"
                placeholder="Name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required
              />

              <div style={{ height: 10 }} />

              <input
                className="field"
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />

              <div style={{ height: 10 }} />

              <input
                className="field"
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />

              <div style={{ height: 12 }} />

              <button className="btn btnPrimary" type="submit" style={{ width: "100%" }}>
                Sign Up
              </button>

              <div className="authLinks">
                <button
                  className="linkBtn"
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setAuthMode("login");
                  }}
                >
                  Back to login
                </button>
              </div>

              {message && <div className="msg">{message}</div>}
            </form>
          )}

          {/* FORGOT */}
          {authMode === "forgot" && (
            <form onSubmit={handleForgotPassword}>
              <h2 className="authTitle">Forgot password</h2>
              <p className="authSub">Enter your email to generate a reset token (demo).</p>

              <input
                className="field"
                type="email"
                placeholder="Email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />

              <div style={{ height: 12 }} />

              <button className="btn btnDark" type="submit" style={{ width: "100%" }}>
                Send Reset
              </button>

              <div className="authLinks">
                <button
                  className="linkBtn"
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setAuthMode("login");
                  }}
                >
                  Back to login
                </button>
              </div>

              {message && <div className="msg">{message}</div>}
            </form>
          )}

          {/* RESET */}
          {authMode === "reset" && (
            <form onSubmit={handleResetPassword}>
              <h2 className="authTitle">Reset password</h2>
              <p className="authSub">Paste the token and set a new password.</p>

              <input
                className="field"
                placeholder="Reset token"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                required
              />

              <div style={{ height: 10 }} />

              <input
                className="field"
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />

              <div style={{ height: 12 }} />

              <button className="btn btnPrimary" type="submit" style={{ width: "100%" }}>
                Reset Password
              </button>

              <div className="authLinks">
                <button
                  className="linkBtn"
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setAuthMode("login");
                  }}
                >
                  Back to login
                </button>
              </div>

              {message && <div className="msg">{message}</div>}
            </form>
          )}
        </div>
      </div>
    );
  }

  // -----------------------
  // Logged-in UI
  // -----------------------
  if (!user) return null;

  return (
    <div className="appShell">
      <div className="appTopbar">
        <div className="appTopbar__wrap">
          <div className="brand">
            LearnEase <span>Pro</span>
          </div>

          <div className="userPill">
            <span>{user?.name}</span>
            <span className="pillBadge">{user?.role}</span>
            <button className="btn btnSoft" onClick={handleLogout} type="button">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="pageWrap">
        <div className="grid2">
          {/* LEFT: Courses */}
          <div className="card">
            <div className="cardHead">
              <div>
                <h3 className="cardTitle">Courses</h3>
                <p className="cardSub">Manage and browse published content.</p>
              </div>

              {(user.role === "admin" || user.role === "faculty") && (
                <button className="btn btnSoft" type="button" onClick={fetchCourses}>
                  Refresh Courses
                </button>
              )}
            </div>

            <div className="divider" />

            {courses.length === 0 ? (
              <p className="smallMuted">No courses available.</p>
            ) : (
              <div className="courseGridApp">
                {courses.map((course) => (
                  <div key={course._id} className="courseCardApp">
                    <div className="courseCardApp__top">
                      <span className="statusBadge">
                        {(course.status || "published").toUpperCase()}
                      </span>
                      <span className="smallMuted">{course.instructor}</span>
                    </div>

                    <div className="courseTitleApp">{course.title}</div>
                    <p className="courseDescApp">{course.description}</p>

                    <div className="courseFooterApp">
                      {(user.role === "admin" || user.role === "faculty") && (
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <button
                            className="btn btnSoft"
                            type="button"
                            onClick={() => handleEditClick(course)}
                          >
                            Edit
                          </button>

                          {/* Admin-only delete */}
                          {user.role === "admin" && (
                            <button
                              className="btn btnSoft"
                              type="button"
                              onClick={() => handleDeleteCourse(course._id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      )}

                      {user.role === "learner" && (
                        <button
                          className="btn btnPrimary"
                          type="button"
                          onClick={() => requestCourseAccess(course._id)}
                        >
                          Request Access
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Admin/Faculty panels */}
          <div style={{ display: "grid", gap: 14 }}>
            {(user.role === "admin" || user.role === "faculty") && (
              <div className="card">
                <div className="cardHead">
                  <div>
                    <h3 className="cardTitle">Access Requests</h3>
                    <p className="cardSub">Approve or deny learner requests.</p>
                  </div>
                  <button className="btn btnSoft" type="button" onClick={fetchAccessRequests}>
                    Refresh
                  </button>
                </div>

                {requestsMessage && <p className="smallMuted">{requestsMessage}</p>}

                {accessRequests.length === 0 ? (
                  <p className="smallMuted" style={{ marginTop: 12 }}>
                    No pending requests.
                  </p>
                ) : (
                  <ul className="reqList">
                    {accessRequests.map((r) => (
                      <li key={r._id} className="reqItem">
                        <div className="reqTop">
                          <div>
                            <div className="reqCourse">{r.course?.title || "Course"}</div>
                            <div className="reqMeta">
                              Learner: {r.learner?.name} ({r.learner?.email})
                              <br />
                              Requested: {new Date(r.createdAt).toLocaleString()}
                            </div>
                          </div>
                          <span className="pillBadge">pending</span>
                        </div>

                        <div className="reqActions">
                          <button
                            className="btn btnPrimary"
                            type="button"
                            onClick={() => updateAccessRequest(r._id, "approved")}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btnSoft"
                            type="button"
                            onClick={() => updateAccessRequest(r._id, "denied")}
                          >
                            Deny
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* ✅ SINGLE (non-duplicated) Course Form Card */}
            {(user.role === "admin" || user.role === "faculty") && (
              <div className="card">
                <div className="cardHead">
                  <div>
                    <h3 className="cardTitle">
                      {editingCourseId
                        ? "Edit Course"
                        : user.role === "admin"
                        ? "Create Course"
                        : "Edit Course"}
                    </h3>

                    <p className="cardSub">
                      {user.role === "admin"
                        ? editingCourseId
                          ? "Update existing course details."
                          : "Create a new course and publish when ready."
                        : editingCourseId
                        ? "Update course details."
                        : "Click Edit on a course to begin."}
                    </p>
                  </div>
                </div>

                <div className="divider" />

                {/* FACULTY: only show form when editing */}
                {user.role === "faculty" && !editingCourseId ? (
                  <p className="smallMuted">Select a course and click “Edit” to update it.</p>
                ) : (
                  <form onSubmit={handleCreateOrUpdateCourse} className="formGrid">
                    <div className="fieldGroup">
                      <div className="fieldLabel">Course Title</div>
                      <input
                        className="field"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="fieldGroup">
                      <div className="fieldLabel">Description</div>
                      <textarea
                        className="field"
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                      />
                    </div>

                    <div className="fieldGroup">
                      <div className="fieldLabel">Instructor</div>
                      <input
                        className="field"
                        type="text"
                        value={instructor}
                        onChange={(e) => setInstructor(e.target.value)}
                        required
                      />
                    </div>

                    <div className="fieldGroup">
                      <div className="fieldLabel">Status</div>
                      <select
                        className="field"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>

                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button
                        className="btn btnDark"
                        type="submit"
                        disabled={user.role === "faculty" && !editingCourseId}
                      >
                        {editingCourseId ? "Update Course" : "Create Course"}
                      </button>

                      {editingCourseId && (
                        <button className="btn btnSoft" type="button" onClick={handleCancelEdit}>
                          Cancel
                        </button>
                      )}
                    </div>

                    <p className="smallMuted">
                      {user.role === "faculty"
                        ? "Faculty can update courses but cannot create or delete."
                        : "Tip: keep courses as Draft until they’re ready for learners."}
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
