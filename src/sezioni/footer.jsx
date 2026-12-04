import "../css/footer.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer className="netflix-footer">
      <div className="footer-container">
        
        {/* Icone Social */}
        <div className="footer-socials">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-youtube"></i>
        </div>

        {/* 4 Colonne di Link */}
        <div className="footer-links-grid">
          <div className="footer-col">
            <a href="#audio">Audio and Subtitles</a>
            <a href="#media">Media Center</a>
            <a href="#privacy">Privacy</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-col">
            <a href="#description">Audio Description</a>
            <a href="#investor">Investor Relations</a>
            <a href="#legal">Legal Notices</a>
          </div>

          <div className="footer-col">
            <a href="#help">Help Center</a>
            <a href="#jobs">Jobs</a>
            <a href="#cookies">Cookie Preferences</a>
          </div>

          <div className="footer-col">
            <a href="#gift">Gift Cards</a>
            <a href="#terms">Terms of Use</a>
            <a href="#corporate">Corporate Information</a>
          </div>
        </div>

        {/* Bottone Service Code */}
        <button className="service-code-btn">Service Code</button>

        {/* Copyright */}
        <p className="footer-copyright">© 1997-2023 Netflix, Inc.</p>

      </div>
    </footer>
  );
};

export default Footer;
