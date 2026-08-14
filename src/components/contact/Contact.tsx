import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-heading">
        <p className="contact-eyebrow">GET IN TOUCH</p>

        <h1>We'd love to hear from you.</h1>

        <p className="contact-subtitle">
          Have a question, want to place an order, or simply want to say hello?
          Send us a message and we'll get back to you.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Let's connect</h2>

          <p>
            Every piece at Blue Petal Studio is made with care. If you have
            questions about our products, custom orders, or anything else,
            we're here to help.
          </p>

          <div className="contact-detail">
            <span>Instagram</span>
            <p>@bluepetalstudio</p>
          </div>

          <div className="contact-detail">
            <span>Email</span>
            <p>hello@bluepetalstudio.com</p>
          </div>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Tell us how we can help..."
            ></textarea>
          </div>

          <button type="submit">Send Message →</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;