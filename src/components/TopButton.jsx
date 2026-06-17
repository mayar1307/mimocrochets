import { useEffect, useState } from "react";

function TopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 500);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <button
      id="topBtn"
      style={{ display: visible ? "block" : "none" }}
      onClick={scrollTop}
    >
      ↑
    </button>
  );
}

export default TopButton;