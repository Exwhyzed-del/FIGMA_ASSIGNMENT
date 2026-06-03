import { useState } from "react";
import "./NewsletterSection.css";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (email.trim()) {
      setSent(true);
      setEmail("");
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <section id="contact" className="newsletter">
      <div className="newsletter__deco newsletter__deco--leaf" />
      <div className="newsletter__deco newsletter__deco--circle" />

      <div className="container">
        <div className="newsletter__card">
          <div className="newsletter__text">
            <div className="newsletter__label">Stay in the loop</div>
            <h2 className="newsletter__heading">
              Subscribe to<br />our newsletter
            </h2>
            <p className="newsletter__sub">
              To help you get more out of our key digital solutions.
            </p>
          </div>

          <div className="newsletter__form">
            <div className="newsletter__input-wrap">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
              <button className="newsletter__btn" onClick={handleSubmit}>
                {sent ? "✓ Subscribed!" : "Subscribe"}
              </button>
            </div>
            <p className="newsletter__privacy">
              No spam, ever. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
