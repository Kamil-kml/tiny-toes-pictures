import "./Pages.css";

export default function CakeSmash() {
  return (
    <section className="page cakesmash">
      <img
        src="./images/boyWithTeddyDuck.jpg"
        alt="Cake smash session"
        className="newborn-image"
      />

      <h2>Cake Smash Photography</h2>

      <p className="intro">
        Cake smash sessions are a joyful way to celebrate your little one’s
        first birthday. These sessions are fun, expressive, and full of
        personality — capturing real laughter, curiosity, and messy moments
        you’ll never forget.
      </p>

      <p className="intro">
        Each session includes styled setups designed to match your child’s
        personality and create beautiful, timeless memories.
      </p>

      <div className="packages">
        <div className="package-card">
          <h3>€180 Basic</h3>
          <p className="price-desc">Simple and natural cake smash session.</p>
          <ul>
            <li>12 professionally edited digital images</li>
            <li>Family portrait included</li>
            <li>One themed setup</li>
            <li>Cake not included (client provides cake)</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card popular">
          <div className="badge">Most Popular</div>

          <h3>€230 Standard</h3>
          <p className="price-desc">
            Full cake smash experience with extra variety.
          </p>
          <ul>
            <li>15 professionally edited digital images</li>
            <li>Family portrait included</li>
            <li>Three themed setups</li>
            <li>Cake included</li>
            <li>2 printed photos (6×8)</li>
            <li>Private online gallery</li>
          </ul>
        </div>

        <div className="package-card">
          <h3>€280 Premium</h3>
          <p className="price-desc">
            Complete luxury-style cake smash experience.
          </p>
          <ul>
            <li>20 professionally edited digital images</li>
            <li>Family portrait included</li>
            <li>Three styled setups (portrait, clean, cake smash)</li>
            <li>Cake included</li>
            <li>5 premium prints (6×8)</li>
            <li>Framed portrait (8×12)</li>
            <li>Priority editing</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
