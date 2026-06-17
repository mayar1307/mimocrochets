import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopButton from "../components/TopButton";
import "../styles/home.css";

function Home() {
  function scrollCarousel(direction) {
    const track = document.querySelector(".carousel-track");

    if (track) {
      track.scrollLeft += direction === "right" ? 500 : -500;
    }
  }

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">HANDMADE CROCHET STUDIO</p>

          <h1>
            Soft pieces,
            made with intention.
          </h1>

          <p className="hero-text">
            Timeless crochet pieces, premium yarns, and custom creations made
            around your vision.
          </p>

          <div className="hero-actions">
            <Link to="/custom" className="btn primary-btn">
              Start Creating
            </Link>

            <Link to="/handmade" className="btn secondary-btn">
              View Collection
            </Link>
          </div>

          <div className="mini-stats">
            <div>
              <strong>100%</strong>
              <span>Handmade</span>
            </div>

            <div>
              <strong>Custom</strong>
              <span>Orders</span>
            </div>

            <div>
              <strong>Premium</strong>
              <span>Yarns</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="image-frame">
            <img src="https://placehold.co/700x850" alt="Crochet handmade piece" />
          </div>

          <div className="floating-card card-one">
            <span>🧶</span>
            <p>Made stitch by stitch</p>
          </div>

          <div className="floating-card card-two">
            <span>✨</span>
            <p>Designed for you</p>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="section-title">
          <p>EXPLORE</p>
          <h2>Our little crochet world</h2>
        </div>

        <div className="grid">
          <Link to="/yarn" className="category-card">
            <img src="https://placehold.co/500x600" alt="" />
            <div>
              <span>01</span>
              <h3>Yarn & Tools</h3>
              <p>Premium fibers for every project.</p>
            </div>
          </Link>

          <Link to="/handmade" className="category-card">
            <img src="https://placehold.co/500x600" alt="" />
            <div>
              <span>02</span>
              <h3>Handmade Pieces</h3>
              <p>Minimal, elegant, carefully crafted.</p>
            </div>
          </Link>

          <Link to="/custom" className="category-card">
            <img src="https://placehold.co/500x600" alt="" />
            <div>
              <span>03</span>
              <h3>Custom Studio</h3>
              <p>Build the piece you imagine.</p>
            </div>
          </Link>

          <Link to="/about" className="category-card">
            <img src="https://placehold.co/500x600" alt="" />
            <div>
              <span>04</span>
              <h3>About Mimo</h3>
              <p>The story behind every stitch.</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="featured">
        <div className="section-header">
          <div>
            <p>FEATURED</p>
            <h2>Popular pieces</h2>
          </div>

          <Link to="/handmade">View All</Link>
        </div>

        <div className="carousel">
          <button className="arrow left" onClick={() => scrollCarousel("left")}>
            &#10094;
          </button>

          <div className="carousel-track">
            {["Flower Bag", "Classic Shawl", "Daisy Earrings", "Laptop Cover", "Headband"].map(
              (item) => (
                <div className="product-card" key={item}>
                  <img src="https://placehold.co/400x520" alt="" />
                  <div className="product-info">
                    <h4>{item}</h4>
                    <p>Soft handmade crochet piece</p>
                  </div>
                </div>
              )
            )}
          </div>

          <button className="arrow right" onClick={() => scrollCarousel("right")}>
            &#10095;
          </button>
        </div>
      </section>

      <section className="values">
        <div className="value-card">
          <span>01</span>
          <h3>Custom Made</h3>
          <p>Every piece starts with your idea and your style.</p>
        </div>

        <div className="value-card">
          <span>02</span>
          <h3>Premium Materials</h3>
          <p>Carefully selected yarns, colors, and textures.</p>
        </div>

        <div className="value-card">
          <span>03</span>
          <h3>Made With Care</h3>
          <p>Every stitch is made slowly, thoughtfully, and beautifully.</p>
        </div>

        <div className="value-card">
          <span>04</span>
          <h3>Timeless Design</h3>
          <p>Minimal crochet pieces made to feel soft and lasting.</p>
        </div>
      </section>

      <section className="custom-banner">
        <p>CUSTOM STUDIO</p>
        <h2>Have an idea? Let’s turn it into a handmade piece.</h2>
        <Link to="/custom">Build Your Piece</Link>
      </section>

      <Footer />
      <TopButton />
    </>
  );
}

export default Home;