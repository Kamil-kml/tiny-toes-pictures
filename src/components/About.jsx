import "./Components.css";

export default function About() {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>
        Welcome, and thank you for visiting my website. My name is Magdalena
        Olejarz, and I am a photographer based in County Galway, just outside
        Athenry. Originally from Poland, I came to Ireland many years ago for
        what was meant to be a holiday. More than two decades later, I am proud
        to call Ireland home and continue to draw inspiration from its
        landscapes, people, and culture. Photography is my passion.
      </p>
      <p>
        I specialise in capturing authentic moments, genuine emotions, and
        meaningful connections, creating timeless images that tell each client's
        unique story. My approach is professional, relaxed, and tailored to
        ensure a comfortable and enjoyable experience. Whether documenting
        family milestones, special occasions, or everyday moments, my goal is to
        create beautiful photographs that will be cherished for generations. I
        look forward to helping you preserve your most precious memories.
        ;).{" "}
      </p>
      <img
        src="./images/Magda.jpg"
        alt="Magdalena Olejarz"
        className="about-image"
      ></img>
    </section>
  );
}
