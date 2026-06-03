import { useEffect, useRef } from "react";
import "./AboutSection.css";

export default function AboutSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("about--visible");
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={ref}>
      {/* Pink blob bg */}
      <div className="about__blob" />

      <div className="container">
        <div className="about__grid">
          {/* Left text */}
          <div className="about__text">
            <h2 className="about__heading">
              Tomorrow should be{" "}
              <span className="about__heading-highlight">better</span>{" "}
              than today
            </h2>
            <p className="about__body">
              We are a creative agency, designed to help individuals, businesses, and organizations understand, navigate, and take advantage of our fast-moving digital world.
            </p>
            <a href="#services" className="about__link">
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right image */}
          <div className="about__image-wrap">
            <div className="about__image-frame">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=480&h=380&fit=crop"
                alt="Team meeting"
              />
            </div>
            <div className="about__badge-card">
              <span className="about__badge-icon">🚀</span>
              <div>
                <div className="about__badge-num">5+ Years</div>
                <div className="about__badge-sub">of excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
