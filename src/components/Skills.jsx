import "./Skill.css";
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "Java",
  "C",
  "Web Development",
  "SQL",
];

function Skills() {
  return (
    <section className="skill-section section" id="skills">

      <div className="section-heading">

        <p className="eyebrow">
          MY TOOLKIT
        </p>

        <h2>
          Skills
        </h2>

      </div>

      <div className="skill-grid">

        {skills.map((skill) => (
          <div
            className="skill-item"
            key={skill}
          >
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;