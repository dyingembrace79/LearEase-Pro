import "./siteLayout.css";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__wrap">
        <div>
          <div className="footer__brand">LearnEase Pro</div>
          <div className="footer__muted">
            Role-based eLearning management system (MERN capstone).
          </div>
        </div>

        <div className="footer__info">
          <div>Email: support@learneasepro.com</div>
          <div>Phone: (555) 012-3456</div>
          <div className="footer__muted">Mon–Fri · 9am–5pm (Central)</div>
        </div>
      </div>
    </footer>
  );
}

