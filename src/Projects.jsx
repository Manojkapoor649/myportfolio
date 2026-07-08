const projects = [
  {
    title: 'AI Interview Question App',
    description: 'A polished app that helps users prepare for interviews with curated questions and answers.',
    stack: ['React', 'JavaScript', 'Responsive UI']
  },
  {
    title: 'Movie Search Bar',
    description: 'A fast, searchable movie explorer built with a clean interface and intuitive filtering.',
    stack: ['HTML', 'CSS', 'API Integration']
  },
  {
    title: 'Vegetable Store',
    description: 'A simple digital storefront designed for browsing products and improving the shopping experience.',
    stack: ['React', 'CSS', 'Component Design']
  }
];

function Project() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Recent work that blends usefulness with strong design.</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="info-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.stack.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Project;