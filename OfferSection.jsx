import { useEffect, useRef } from "react";
import "./OfferSection.css";

const services = [
  {
    icon: "🌐",
    title: "Office of multiple internet system",
    desc: "Seamlessly connect your entire digital infrastructure under one roof.",
  },
  {
    icon: "📊",
    title: "The bigger, fill, far better digital you thrive",
    desc: "Scale your brand presence with data-driven strategies that convert.",
  },
  {
    icon: "🤝",
    title: "Collaborative & partnerships",
    desc: "Build meaningful long-term relationships that drive mutual growth.",
  },
  {
    icon: "💬",
    title: "We talk about our weight",
    desc: "Honest communication, transparent processes, and accountable delivery.",
  },
  {
    icon: "🎓",
    title: "Soft Digital content, know, digital",
    desc: "Expert-led digital education and content strategies that resonate.",
  },
  {
    icon: "✈️",
    title: "Piloting digital confidence",
    desc: "Navigate digital transformation with clarity, purpose, and speed.",
  },
];

export default function OfferSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("offer--visible");
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="offer" className="offer" ref={ref}>
      <div className="container">
        <div className="offer__header">
          <h2 className="offer__heading">
            What we <span className="offer__heading-accent">can</span>
            <br />
            offer <span className="offer__heading-underline">you!</span>
          </h2>
        </div>

        <div className="offer__grid">
          {services.map((s, i) => (
            <div
              key={i}
              className="offer__card"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="offer__card-icon">{s.icon}</div>
              <div className="offer__card-content">
                <h3 className="offer__card-title">{s.title}</h3>
                <p className="offer__card-desc">{s.desc}</p>
              </div>
              <div className="offer__card-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
