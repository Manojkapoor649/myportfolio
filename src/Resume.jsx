function Resume() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <p className="eyebrow">Resume</p>
        <h2>Education, experience, and what I bring to a team.</h2>
      </div>
      <div className="resume-grid">
        <div>
          <h3>Education</h3>
          <p><strong>MCA</strong> — Chandigarh University</p>
          <p>Building a strong foundation in software development, databases, and modern application architecture.</p>
        </div>
        <div>
          <h3>Training</h3>
          <p><strong>Full-Stack Web Development</strong> — IT Vedant</p>
          <p>Focused on hands-on web development with practical projects and product-minded thinking.</p>
        </div>
      </div>
      <a className="btn btn-primary" href="#contact">Request Full Resume</a>
    </div>
  );
}

export default Resume;