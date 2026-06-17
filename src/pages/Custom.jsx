import { useState } from "react";
import Navbar from "../components/Navbar";
import TopButton from "../components/TopButton";
import "../styles/custom.css";

function Custom() {
  const [product, setProduct] = useState("Bag");
  const [pattern, setPattern] = useState("Granny Square");
  const [color, setColor] = useState("White");
  const [style, setStyle] = useState("Elegant");

  const products = ["Bag", "Shawl", "Earrings", "Laptop Cover", "Headband"];
  const patterns = ["Granny Square", "Floral", "Mesh", "Minimal"];
  const styles = ["Elegant", "Minimal", "Beach", "Vintage"];

  const colors = [
    { name: "White", className: "white" },
    { name: "Beige", className: "beige" },
    { name: "Pink", className: "pink" },
    { name: "Green", className: "green" },
    { name: "Black", className: "black" }
  ];

  return (
    <>
      <Navbar />

      <section className="hero">
        <p>CUSTOM STUDIO</p>
        <h1>Build the piece you imagine.</h1>
      </section>

      <section className="studio">
        <div className="builder">
          <h2>1. Product Type</h2>

          <div className="choices">
            {products.map((item) => (
              <button
                key={item}
                className={product === item ? "choice active" : "choice"}
                onClick={() => setProduct(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <h2>2. Pattern</h2>

          <div className="choices">
            {patterns.map((item) => (
              <button
                key={item}
                className={pattern === item ? "choice active" : "choice"}
                onClick={() => setPattern(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <h2>3. Color Palette</h2>

          <div className="colors">
            {colors.map((item) => (
              <button
                key={item.name}
                className={
                  color === item.name
                    ? `color ${item.className} active`
                    : `color ${item.className}`
                }
                onClick={() => setColor(item.name)}
              ></button>
            ))}
          </div>

          <h2>4. Style</h2>

          <div className="choices">
            {styles.map((item) => (
              <button
                key={item}
                className={style === item ? "choice active" : "choice"}
                onClick={() => setStyle(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <h2>Describe Your Vision</h2>

          <textarea placeholder="Describe your dream piece..."></textarea>

          <button className="submit-btn">Submit Custom Request</button>
        </div>

        <div className="preview">
          <p>LIVE PREVIEW</p>

          <h3>{product}</h3>

          <div className="preview-image">
            <img src="https://placehold.co/500x600" alt="" />
          </div>

          <div className="summary">
            <p>
              Pattern: <span>{pattern}</span>
            </p>

            <p>
              Color: <span>{color}</span>
            </p>

            <p>
              Style: <span>{style}</span>
            </p>
          </div>
        </div>
      </section>

      <TopButton />
    </>
  );
}

export default Custom;