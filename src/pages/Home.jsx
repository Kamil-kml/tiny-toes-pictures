import Slider from "../components/Slider";
import Parallax from "../components/Parallax";
import About from "../components/About";

export default function Home() {
  return (
    <>
      <Slider />
      <Parallax />
      <About />

      <section className="why">
        <h2>Why Choose Me</h2>

        <div className="why-grid">
          <div className="why-card">
            <h3>Gentle, Baby-Led Approach</h3>
            <p>
              Sessions are never rushed. I follow your baby’s rhythm to ensure
              comfort, safety, and natural moments.
            </p>
          </div>

          <div className="why-card">
            <h3>Relaxed Home Studio</h3>
            <p>
              A calm, warm environment designed to make parents and children
              feel completely at ease.
            </p>
          </div>

          <div className="why-card">
            <h3>Professional Editing</h3>
            <p>
              Every image is carefully edited to create soft, timeless, and
              natural results.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
