import Navbar from "./Navbar";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import HelpSection from "./HelpSection";
import OfferSection from "./OfferSection";
import TestimonialsSection from "./TestimonialsSection";
import NewsletterSection from "./NewsletterSection";
import Footer from "./Footer";
import "./globals.css";

export default function App() {
  console.log("App rendered");
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <AboutSection />
      <HelpSection />
      <OfferSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
