import "./Pages.css";

export default function Family() {
  return (
    <section className="page family">
      <img
        src="./images/newbornWithBrother.jpg"
        alt="Family session"
        className="newborn-image"
      />

      <h2>Family Portraits</h2>

      <p className="intro">
        Family sessions are about connection, emotion, and genuine moments. My
        goal is to create natural, timeless images that reflect your family’s
        personality and love.
      </p>

      <p className="intro">
        Sessions are relaxed and child-friendly, allowing real interactions to
        unfold naturally.
      </p>

      <div className="packages">
        <div className="package-card">
          <h3>€200 Basic</h3>
          <p className="price-desc">Simple and relaxed family session.</p>
          <ul>
            <li>1 hour studio session</li>
            <li>10 professionally edited images</li>
            <li>One family setup</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card popular">
          <div className="badge">Most Popular</div>

          <h3>€240 Standard</h3>
          <p className="price-desc">
            More variety and finished prints included.
          </p>
          <ul>
            <li>1–1.5 hour session</li>
            <li>14 professionally edited images</li>
            <li>Two family setups (parents + children combinations)</li>
            <li>2 printed photos (6×8)</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card">
          <h3>€300 Premium</h3>
          <p className="price-desc">Complete family storytelling experience.</p>
          <ul>
            <li>Up to 2 hour session</li>
            <li>20 professionally edited images</li>
            <li>Multiple family combinations</li>
            <li>5 premium prints (6×8)</li>
            <li>Framed portrait (8×12)</li>
            <li>Priority editing</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
