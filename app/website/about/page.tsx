
import AboutHero from "./components/AboutHero";
import AboutFeatures from "./components/AboutFeatures";

import "./about.scss";

export default function AboutPage() {
  return (
    <main className="aboutPage">
      {/* Section 1: About, Mission, Vision and Values */}
      <AboutHero />

      {/* Section 2: Platform Features */}
      <AboutFeatures />
    </main>
  );
}
