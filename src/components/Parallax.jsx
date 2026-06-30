import { useEffect, useState } from "react";

export default function Parallax() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.pageYOffset);
    };

    window.addEventListener("scroll", handleScroll);

    // Set initial position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="parallax-container">
      <div
        className="parallax-bg"
        style={{
          transform: `translateY(${offsetY * 0.35}px) scale(1.1)`,
        }}
      />

      <div className="parallax-content">
        <h1>Welcome to Tiny Toes Photography</h1>

        <p>
          Capturing precious moments of newborns, maternity, families and
          milestone celebrations with love and care.
        </p>
      </div>
    </section>
  );
}
