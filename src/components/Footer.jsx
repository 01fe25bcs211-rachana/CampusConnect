import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div>
          <h3 className="footer-title">CampusConnect</h3>
          <p className="footer-text">
            Student Community and Peer Support Platform for College Students.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/communities">Communities</Link>
          <Link to="/study-groups">Study Groups</Link>
          <Link to="/study-partners">Study Partners</Link>
          <Link to="/mentorship">Mentorship</Link>
          <Link to="/support">Support</Link>
          <Link to="/feedback">Anonymous Feedback</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CampusConnect. Built for Web Technologies Lab.</p>
      </div>
    </footer>
  );
}

export default Footer;
