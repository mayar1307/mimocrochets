import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Yarn from "./pages/Yarn";
import Handmade from "./pages/Handmade";
import Custom from "./pages/Custom";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/yarn" element={<Yarn />} />
        <Route path="/handmade" element={<Handmade />} />
        <Route path="/custom" element={<Custom />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;