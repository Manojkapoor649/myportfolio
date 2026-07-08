function Contact() {
  return (
    <div className="section-card contact-card">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let&apos;s build something meaningful together.</h2>
      </div>
      <div className="contact-grid">
        <div>
          <p>Email: <a href="mailto:manojkapoor@example.com">manojkapoor@example.com</a></p>
          <p>Location: Chandigarh, India</p>
          <p>Open to freelance work, internships, and full-time opportunities.</p>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <input type="text" placeholder="Your name" />
          <input type="email" placeholder="Your email" />
          <textarea rows="4" placeholder="Tell me about your project" />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;