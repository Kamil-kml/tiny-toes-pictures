import "./Pages.css";

export default function Newborn() {
  return (
    <section className="newborn">
      <img
        src="./images/newbornOnPillow.jpg"
        alt="Newborn session"
        className="newborn-image"
      />
      <h2>Newborn Session</h2>

      <p className="intro">
        When to take newborn photos? The best time is within the first two weeks
        of life (around days 8–10) to capture those sleepy, curly poses.
      </p>

      <p className="intro">
        If you'd like to book your newborn session, feel free to get in touch.
      </p>

      <div className="packages">
        {/* BASIC */}
        <div className="package-card">
          <h3>€250 Package</h3>
          <p className="price-desc">
            Up to 2 hours in my home studio, relaxed experience.
          </p>

          <ul>
            <li>10 high-resolution images</li>
            <li>Family photo included</li>
            <li>Online gallery</li>
          </ul>
        </div>

        {/* POPULAR */}
        <div className="package-card popular">
          <div className="badge">Most Popular</div>

          <h3>€290 Package (300)</h3>
          <p className="price-desc">Balanced package with prints included.</p>

          <ul>
            <li>Up to 2 hours studio time</li>
            <li>12 high-resolution images</li>
            <li>4 premium prints (6” × 8”)</li>
            <li>Family photo included</li>
            <li>Online gallery</li>
          </ul>
        </div>

        {/* SIGNATURE */}
        <div className="package-card">
          <h3>€350 Signature (380)</h3>
          <p className="price-desc">Full luxury session with framed artwork.</p>

          <ul>
            <li>2–3 hours studio time</li>
            <li>14 edited images</li>
            <li>6 premium prints</li>
            <li>One framed print (12” × 18”)</li>
            <li>Family photo included</li>
            <li>Online gallery</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
