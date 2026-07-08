const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    title: 'Styling & UX',
    items: ['Bootstrap', 'Responsive Design', 'Accessibility']
  },
  {
    title: 'Workflow',
    items: ['Git', 'Vite', 'Debugging', 'Performance Optimization']
  }
];

function Skills() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Tools and strengths I use to ship polished products.</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;