import Navbar from "../components/Navbar";
import TopButton from "../components/TopButton";
import "../styles/collections.css";

function Handmade() {
  const rows = [
    {
      title: "Bags",
      items: ["Tote Bag", "Flower Bag", "Shoulder Bag", "Mini Bag"]
    },
    {
      title: "Shawls",
      items: ["Classic Shawl", "Boho Shawl", "Summer Shawl", "Winter Shawl"]
    },
    {
      title: "Earrings",
      items: ["Daisy Earrings", "Minimal Earrings", "Vintage Earrings", "Custom Earrings"]
    },
    {
      title: "Laptop Covers",
      items: ["Neutral Sleeve", "Flower Sleeve", "Modern Sleeve"]
    }
  ];

  function scrollTrack(e, direction) {
    const carousel = e.currentTarget.closest(".carousel");
    const track = carousel.querySelector(".track");
    track.scrollLeft += direction === "right" ? 400 : -400;
  }

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <h1>Handmade Collection</h1>
        <p>Designed stitch by stitch. Crafted to last.</p>
      </section>

      {rows.map((row) => (
        <section className="product-row" key={row.title}>
          <div className="row-header">
            <h2>{row.title}</h2>
          </div>

          <div className="carousel">
            <button className="arrow left" onClick={(e) => scrollTrack(e, "left")}>
              &#10094;
            </button>

            <div className="track">
              {row.items.map((item) => (
                <div className="card" key={item}>
                  <img src="https://placehold.co/500x600" alt="" />
                  <h3>{item}</h3>
                </div>
              ))}
            </div>

            <button className="arrow right" onClick={(e) => scrollTrack(e, "right")}>
              &#10095;
            </button>
          </div>
        </section>
      ))}

      <TopButton />
    </>
  );
}

export default Handmade;