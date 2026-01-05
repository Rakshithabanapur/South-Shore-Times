import "./Footer.css";
import { Link } from "react-router-dom";
import footerLogo from "../../images/FooterImages/FooterLogo.avif"; 

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <img src={footerLogo} alt="South Shore Times" className="footer-logo" />
        </div>

        <div className="footer-right">
          <nav className="footer-links">
            <Link to="/about">About Us</Link>
            <span>|</span>
            <Link to="/terms">Terms & Agreement</Link>
            <span>|</span>
            <Link to="/town-links">Town Links</Link>
            <span>|</span>
            <Link to="/advertise">Advertise</Link>
            <span>|</span>
            <Link to="/publishers">Community Publishers</Link>
          </nav>

          <p className="footer-copy">
            Copyright © 2025 by Times Media Group. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
