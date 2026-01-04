import "./Home.css";

export default function Home({ onLoginClick, publicPage, onNavigate, courses })
 {
  return (
    <div className="home">
      <header className="homeNav">
  <div className="homeNav__wrap">
    <button className="homeNav__brandBtn" onClick={() => onNavigate("home")}>
      LearnEase <span>Pro</span>
    </button>

    <nav className="homeNav__links">
      <button className="homeNav__link" onClick={() => onNavigate("home")}>Home</button>
      <button className="homeNav__link" onClick={() => onNavigate("courses")}>Courses</button>
      <button className="homeNav__link" onClick={() => onNavigate("news")}>News</button>
      <button className="homeNav__link" onClick={() => onNavigate("contact")}>Contact</button>
      <button className="homeNav__cta" onClick={onLoginClick}>Login</button>
    </nav>
  </div>
</header>
{publicPage === "home" && (
  <>
    <section className="hero">
      <div className="hero__wrap">
        <div>
          <p className="pill">Learning Management System</p>
          <h1 className="hero__title">
            LearnEase Pro helps admins, faculty, and learners succeed.
          </h1>
          <p className="hero__subtitle">
            Browse published courses, manage content, and enforce role-based access — all in a real MERN app.
          </p>

          <div className="hero__actions">
            <button className="btn btn--primary" onClick={onLoginClick}>
              Login to Continue
            </button>
            <a className="btn btn--secondary" href="#about">
              Learn more
            </a>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat__value">Admin</div>
              <div className="stat__label">Full control</div>
            </div>
            <div className="stat">
              <div className="stat__value">Faculty</div>
              <div className="stat__label">Update courses</div>
            </div>
            <div className="stat">
              <div className="stat__value">Learner</div>
              <div className="stat__label">Browse & access</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card__title">What you can do</h3>
          <ul className="card__list">
            <li>✅ Admin: create users and manage courses</li>
            <li>✅ Faculty: update course details</li>
            <li>✅ Learner: view published courses</li>
            <li>✅ Authorization enforced via middleware</li>
          </ul>

          <div className="card__note">
            This is the public homepage. Login to access dashboards.
          </div>
        </div>
      </div>
    </section>

    <section id="about" className="section">
      <div className="section__wrap">
        <h2 className="section__title">Built like a real application</h2>
        <p className="section__subtitle">
          Node + Express + MongoDB backend with hashed passwords and role-based authorization.
        </p>

        <div className="grid3">
          <div className="feature">
            <h3>Secure Auth</h3>
            <p>Passwords are bcrypt-hashed. Login establishes authenticated access.</p>
          </div>
          <div className="feature">
            <h3>Role-based Permissions</h3>
            <p>Admins, faculty, and learners have strict permissions via middleware.</p>
          </div>
          <div className="feature">
            <h3>Course CRUD</h3>
            <p>Admins manage courses, faculty updates, learners read published courses.</p>
          </div>
        </div>   
      </div>
    </section>
    
   
  </>
)}

{publicPage === "courses" && (
  <section className="section">
    <div className="section__wrap">
      <div className="catalogHeader">
        <div>
          <h2 className="section__title">Courses</h2>
          <p className="section__subtitle">
            Browse published courses. Login to request access.
          </p>
        </div>

        <div className="catalogControls">
          <input
            className="catalogSearch"
            placeholder="Search courses..."
            onChange={(e) => onNavigate?.("courses") /* no-op; UI only */}
          />
          <button className="catalogLoginBtn" onClick={onLoginClick}>
            Login
          </button>
        </div>
      </div>

      {(!courses || courses.length === 0) ? (
        <div className="emptyState">
          <div className="emptyState__title">No courses available yet</div>
          <div className="emptyState__text">
            Admins can create courses and publish them to show here.
          </div>
          <button className="emptyState__btn" onClick={onLoginClick}>
            Login as Admin
          </button>
        </div>
      ) : (
        <div className="courseGrid">
          {courses
            // Public view should show published only (fallback: show all if status missing)
            .filter((c) => !c.status || c.status === "published")
            .map((c) => (
              <div key={c._id} className="courseCard">
                <div className="courseTop">
                  <span className="courseBadge">
                    {c.status ? c.status.toUpperCase() : "PUBLISHED"}
                  </span>
                  <span className="courseMetaSmall">
                    {c.level || "Beginner"} • {c.category || "General"}
                  </span>
                </div>

                <h3 className="courseTitle">{c.title}</h3>

                <p className="courseDesc">
                  {c.description || "No description provided."}
                </p>

                <div className="courseBottom">
                  <div className="instructorBlock">
                    <div className="avatar">
                      {(c.instructor || "F").trim().charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="instructorLabel">Instructor</div>
                      <div className="instructorName">{c.instructor || "Faculty"}</div>
                    </div>
                  </div>

                  <button className="courseBtn" onClick={onLoginClick}>
                    Request Access
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  </section>
)}

{publicPage === "news" && (
  <section className="section">
    <div className="section__wrap">
      <h2 className="section__title">News</h2>
      <p className="section__subtitle">Platform updates and announcements.</p>

      <div className="newsList">
        <article className="newsItem">
          <div className="newsDate">Jan 2026</div>
          <h3 className="newsTitle">Public homepage launched</h3>
          <p className="newsBody">LearnEase Pro now includes a public marketing site experience.</p>
        </article>
        <article className="newsItem">
          <div className="newsDate">Dec 2025</div>
          <h3 className="newsTitle">Role-based authorization finalized</h3>
          <p className="newsBody">Admins, faculty, and learners are restricted by middleware and UI.</p>
        </article>
      </div>
    </div>
  </section>
)}

{publicPage === "contact" && (
  <section className="section">
    <div className="section__wrap">
      <h2 className="section__title">Contact</h2>
      <p className="section__subtitle">Reach out to LearnEase Pro support.</p>

      <div className="contactGrid">
        <div className="contactCard">
          <h3>Support</h3>
          <p>Email: support@learneasepro.com</p>
          <p>Phone: (555) 012-3456</p>
          <p className="muted" style={{ marginTop: 10 }}>Mon–Fri · 9am–5pm (Central)</p>
        </div>

        <div className="contactCard">
          <h3>Send a message</h3>
          <div className="contactForm">
            <input placeholder="Name" />
            <input placeholder="Email" />
            <textarea rows="4" placeholder="Message" />
            <button onClick={() => alert("Demo form (not wired).")} className="contactBtn">
              Send
            </button>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            Demo UI for capstone visuals. Can be wired to an API later.
          </p>
        </div>
      </div>
    </div>
  </section>
)}
 <footer className="footer">
      <div className="footer__wrap">
        <div>
          <div className="footer__brand">LearnEase Pro</div>
          <div className="muted">Capstone MERN Learning Management System</div>
        </div>
        <div className="footer__right">
          <div>support@learneasepro.com</div>
          <div>(555) 012-3456</div>
          <div className="muted">Mon–Fri · 9am–5pm (Central)</div>
        </div>
      </div>
    </footer>
    </div>


  );
} 



