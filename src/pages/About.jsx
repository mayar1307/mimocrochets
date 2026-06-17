import Navbar from "../components/Navbar";
import "../styles/about.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <p>ABOUT MIMO</p>

        <h1>Every stitch starts with an idea.</h1>
      </section>

      <section className="story">
        <div className="text">
          <h2>Our Story</h2>

          <p>
            Mimocrochets was created from a passion for handmade craftsmanship.
            Every product is designed with care, creativity, and attention to detail.
          </p>

          <p>
            From premium yarns to custom-made pieces, our goal is to turn
            imagination into something tangible.
          </p>
        </div>

        <div className="image">
          <img src="https://placehold.co/700x800" alt="" />
        </div>
      </section>

      <section className="mission">
        <div className="box">
          <h3>Creativity</h3>
          <p>Unique handmade designs.</p>
        </div>

        <div className="box">
          <h3>Quality</h3>
          <p>Premium materials and craftsmanship.</p>
        </div>

        <div className="box">
          <h3>Community</h3>
          <p>Built for crochet lovers and makers.</p>
        </div>
      </section>
    </>
  );
}

export default About;