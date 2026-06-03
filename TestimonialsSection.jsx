import { useEffect, useRef, useState } from "react";
import "./TestimonialsSection.css";

const testimonials = [
  {
    id: 1,
    name: "Marcus Reed",
    role: "Product Lead, Nexara",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face",
    text: "Domentum adapted our life with zero friction from the negotiation stage. The client found a 50% increase in clarity and ease. They had an impressive ability to use technologies that their company hadn't, and which they accepted by everyone to use and adopt.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "CEO, Blossom Co.",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&h=80&fit=crop&crop=face",
    text: "Working with Domentum was transformative. They understood our vision from day one and delivered beyond expectations. Their team's expertise in digital strategy helped us grow 3x in just six months.",
    rating: 5,
  },
  {
    id: 3,
    name: "James Okafor",
    role: "CTO, Sphera Labs",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=80&h=80&fit=crop&crop=face",
    text: "The level of craft and care they bring to every project is unmatched. Domentum doesn't just build products — they build confidence. Our entire team is now more aligned and more productive.",
    rating: 5,
  },
];

const sideAvatars = [
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=60&h=60&fit=crop&crop=face",
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add("testi--visible");
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="testi" ref={ref}>
      <div className="container">
        <div className="testi__header">
          <div className="testi__label">Testimonials</div>
          <h2 className="testi__heading">
            What our customer{" "}
            <span className="testi__heading-accent">says About Us</span>
          </h2>
        </div>

        <div className="testi__layout">
          {/* Side avatars */}
          <div className="testi__avatars-col">
            {sideAvatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Client ${i + 1}`}
                className="testi__side-avatar"
                style={{ animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </div>

          {/* Main card */}
          <div className="testi__card" key={active}>
            <div className="testi__quote">"</div>
            <p className="testi__text">{t.text}</p>
            <div className="testi__stars">
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} className="testi__star">★</span>
              ))}
            </div>
            <div className="testi__person">
              <img src={t.avatar} alt={t.name} className="testi__person-avatar" />
              <div>
                <div className="testi__person-name">{t.name}</div>
                <div className="testi__person-role">{t.role}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
