import Navbar from "../components/Navbar";
import "../styles/contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-section">
        <h1>Let's Create Something Beautiful.</h1>

        <p>Questions, custom requests, collaborations, or orders.</p>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </>
  );
}

export default Contact;