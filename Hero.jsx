import { useEffect, useRef } from "react";
import "./Hero.css";

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108755-2616b332c3c2?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          heroRef.current?.classList.add("hero--visible");
        }
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* Background blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__blob hero__blob--3" />

      <div className="container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Trusted by 10,000+ teams worldwide
          </div>

          <h1 className="hero__heading">
            The thinkers and doers were{" "}
            <span className="hero__heading-accent">
              changing the status Quo
            </span>{" "}
            with
          </h1>

          <p className="hero__sub">
            We are driven by our projects, designed to empower creators, researchers, togethers — anyone willing to put in the effort with their own ideas and insights.
          </p>

          <div className="hero__actions">
            <a href="#about" className="hero__btn hero__btn--primary">
              Get Started
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#services" className="hero__btn hero__btn--outline">
              See Our Work
            </a>
          </div>

          {/* Avatars strip */}
          <div className="hero__social-proof">
            <div className="hero__avatars">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Team member ${i + 1}`}
                  className="hero__avatar"
                  style={{ zIndex: avatars.length - i }}
                />
              ))}
            </div>
            <div className="hero__social-text">
              <strong>4.9★</strong> from 2,400+ happy clients
            </div>
          </div>
        </div>

        {/* Floating cards & images */}
        <div className="hero__visual">
          <div className="hero__img-main animate-float">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=480&h=380&fit=crop"
              alt="Team collaboration"
            />
          </div>

          <div className="hero__card hero__card--stats">
            <div className="hero__card-value">200+</div>
            <div className="hero__card-label">Projects Done</div>
          </div>

          <div className="hero__card hero__card--clients">
            <div className="hero__card-value">98%</div>
            <div className="hero__card-label">Success Rate</div>
          </div>

          {/* Decorative shapes */}
          <div className="hero__deco hero__deco--circle" />
          <div className="hero__deco hero__deco--triangle" />
          <div className="hero__deco hero__deco--dot-grid" />
        </div>
      </div>
    </section>
  );
}
