import "./Footer.css";

const footerLinks = {
  Company: ["About Us", "Careers", "Blog", "Press"],
  "Terms & Policies": ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
  "Follow Us": ["Twitter", "LinkedIn", "Instagram", "YouTube"],
  "Partner Policies": ["Affiliate Program", "API Access", "White Label", "Enterprise"],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">Domentum</div>
            <p className="footer__tagline">
              Building tomorrow's digital foundations with clarity, purpose, and craft.
            </p>
            <div className="footer__socials">
              {["𝕏", "in", "◎", "▶"].map((s, i) => (
                <a key={i} href="#" className="footer__social-btn" aria-label={`Social ${i}`}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col} className="footer__col">
              <h4 className="footer__col-title">{col}</h4>
              <ul className="footer__col-links">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Domentum. All rights reserved.</p>
          <p>Made with ♥ for dreamers & doers</p>
        </div>
      </div>
    </footer>
  );
}
