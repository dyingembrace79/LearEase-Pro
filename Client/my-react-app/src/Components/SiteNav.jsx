import { NavLink } from "react-router-dom";
import "./siteLayout.css";

export default function SiteNav() {
  return (
    <header className="nav">
      <div className="nav__wrap">
        <NavLink to="/" className="nav__brand">
          LearnEase <span>Pro</span>
        </NavLink>

        <nav className="nav__links">
          <NavLink to="/courses" className="nav__link">Courses</NavLink>
          <NavLink to="/news" className="nav__link">News</NavLink>
          <NavLink to="/contact" className="nav__link">Contact</NavLink>
          <NavLink to="/login" className="nav__cta">Login</NavLink>
        </nav>
      </div>
    </header>
  );
}
