import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Business Website",
    budget: "Not decided",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const message = `
Hello! I found your portfolio.

Name: ${form.name}
Email: ${form.email}
Service: ${form.service}
Budget: ${form.budget}

Project Details:
${form.message}

Let's discuss my project.
    `.trim();

    const url =
      "https://wa.me/918485802369?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="contact-section">

      <div className="contact-top">
        <span>08 / LET'S CONNECT</span>
        <span className="contact-availability">
          <i></i> Available for work
        </span>
      </div>

      <h2 className="contact-heading">
        Have an idea?
        <br />
        <span>Let's make it happen.</span>
      </h2>

      <p className="contact-intro">
        Whether you're starting a business, upgrading
        your website or building something completely
        new — I'd love to hear from you.
      </p>

      <div className="contact-grid">

        <div className="contact-information">

          <span className="contact-small-label">
            GET IN TOUCH
          </span>

          <h3>Great projects start with a conversation.</h3>

          <div className="contact-detail">
            <span>EMAIL</span>
            <a href="mailto:sayeedmomin09@gmail.com">
              sayeedmomin09@gmail.com
            </a>
          </div>

          <div className="contact-detail">
            <span>PHONE / WHATSAPP</span>
            <a href="tel:+918485802369">
              +91 84858 02369
            </a>
          </div>

          <div className="contact-detail">
            <span>BASED IN</span>
            <p>Goa, India 🇮🇳</p>
          </div>

          <div className="contact-detail">
            <span>WORKING WITH</span>
            <p>Clients locally and remotely.</p>
          </div>

          <a
            className="direct-whatsapp"
            href="https://wa.me/918485802369"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat directly on WhatsApp ↗
          </a>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h3>Tell me about your project.</h3>

          <div className="contact-field">
            <label htmlFor="client-name">Your name *</label>
            <input
              id="client-name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="client-email">Your email *</label>
            <input
              id="client-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="client-service">
              What are you looking for?
            </label>

            <select
              id="client-service"
              name="service"
              value={form.service}
              onChange={handleChange}
            >
              <option>Business Website</option>
              <option>Full Stack Website</option>
              <option>Custom Software</option>
              <option>Website Redesign</option>
              <option>Collaboration</option>
              <option>Other</option>
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="client-budget">
              Estimated budget
            </label>

            <select
              id="client-budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
            >
              <option>Not decided</option>
              <option>₹8,000 - ₹12,000</option>
              <option>₹12,000 - ₹30,000</option>
              <option>₹30,000 - ₹50,000</option>
              <option>₹50,000+</option>
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="client-message">
              Tell me about your project *
            </label>

            <textarea
              id="client-message"
              name="message"
              rows={5}
              placeholder="Your idea, requirements and goals..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
          >
            Send enquiry on WhatsApp ↗
          </button>

          <p className="contact-form-note">
            Your enquiry will open in WhatsApp.
            Review the message and press Send.
          </p>

        </form>

      </div>

    </section>
  );
}