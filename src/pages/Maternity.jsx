import "./Pages.css";

export default function Maternity() {
  return (
    <section className="page maternity">
      <img
        src="./images/pregnant.jpg"
        alt="Maternity session"
        className="newborn-image"
      />

      <h2>Maternity Photography</h2>

      <p className="intro">
        Celebrate your pregnancy with a relaxed maternity photoshoot designed to
        capture this special chapter in your life.
      </p>

      <p className="intro">
        My sessions are calm, guided, and focused on natural beauty and emotion.
      </p>

      <div className="packages">
        <div className="package-card">
          <h3>€220 Basic</h3>
          <p className="price-desc">Simple and elegant maternity session.</p>
          <ul>
            <li>1 hour studio session</li>
            <li>8 professionally edited images</li>
            <li>One outfit / styling guidance</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card popular">
          <div className="badge">Most Popular</div>

          <h3>€270 Standard</h3>
          <p className="price-desc">Balanced session with printed memories.</p>
          <ul>
            <li>1.5 hour studio session</li>
            <li>12 professionally edited images</li>
            <li>2 outfit changes</li>
            <li>2 printed photos (6×8)</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card">
          <h3>€320 Premium</h3>
          <p className="price-desc">Luxury maternity experience.</p>
          <ul>
            <li>Up to 2 hour session</li>
            <li>18 professionally edited images</li>
            <li>3 outfit changes</li>
            <li>5 premium prints (6×8)</li>
            <li>Framed portrait (8×12)</li>
            <li>Priority editing</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
