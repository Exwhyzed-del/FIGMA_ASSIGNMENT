import { useEffect, useRef } from "react";
import "./HelpSection.css";

export default function HelpSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("help--visible");
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="help" ref={ref}>
      <div className="container">
        <div className="help__grid">
          {/* Left image */}
          <div className="help__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=420&h=400&fit=crop"
              alt="Person working"
              className="help__image"
            />
            <div className="help__deco-triangle" />
            <div className="help__deco-ring" />
          </div>

          {/* Right text */}
          <div className="help__text">
            <div className="help__label">Our Purpose</div>
            <h2 className="help__heading">
              See how we can{" "}
              <span className="help__heading-accent">help you progress</span>
            </h2>
            <p className="help__body">
              We don't stop at delivering results — we make sure every client understands the process, controls the progress, and comes out ahead. Partner with a team that grows alongside you.
            </p>

            <div className="help__stats">
              {[
                { value: "200+", label: "Projects completed" },
                { value: "50+", label: "Team members" },
                { value: "15+", label: "Countries served" },
              ].map((s) => (
                <div key={s.label} className="help__stat">
                  <div className="help__stat-value">{s.value}</div>
                  <div className="help__stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            <a href="#contact" className="help__cta">
              Explore services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
