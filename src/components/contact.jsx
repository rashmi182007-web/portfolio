import { useState } from "react";
import "./Contact.css";
function Contact() {

  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessageSent(true);

    event.target.reset();

    setTimeout(() => {
      setMessageSent(false);
    }, 4000);
  };

  return (
   <section id="contact" className="contact-section">

  <h2>Get in Touch</h2>

  <form id="contact-form">

    <div className="form-group">
      <label htmlFor="name">Name</label>

      <input
        type="text"
        id="name"
        placeholder="Enter your name"
        required
      />
    </div>

    <div className="form-group">
      <label htmlFor="email">Email</label>

      <input
        type="email"
        id="email"
        placeholder="Enter your email"
        required
      />
    </div>

    <div className="form-group">
      <label htmlFor="message">Message</label>

      <textarea
        id="message"
        rows="5"
        placeholder="Enter your message"
        required
      ></textarea>
    </div>

    <button id="submit" type="submit">
      Send Message
    </button>

  </form>

</section>
  );
}

export default Contact;