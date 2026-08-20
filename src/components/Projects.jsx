import "./Projects.css";
const projects = [
  {
    title: "Weather App",
    description: "Real-time weather dashboard.",
    image: "https://i.pinimg.com/originals/c3/fe/af/c3feaf08e68eac06348cbfb9b8a7540e.png",
    tags: ["React", "API"],
    github: "https://github.com/rashmi182007-web",
  },

  {
    title: "Calculator App",
    description:
      "A simple calculator that performs basic arithmetic operations like addition, subtraction, multiplication, and division.",
    image: "https://tse2.mm.bing.net/th/id/OIP.7A1C0hse5BV_Hfw-0AXEAwHaF0?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/rashmi182007-web",
  },
];

function Projects() {
  return (
    <section
      className="project-section section"
      id="projects"
    >

      <div className="section-heading">

        <p className="eyebrow">
          MY WORK
        </p>

        <h2>
          My Projects
        </h2>

      </div>

      <div className="project-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.title}
          >

            <img
              src={project.image}
              alt={project.title}
            />

            <div className="project-card-content">

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="project-tags">

                {project.tags.map((tag) => (

                  <span
                    className="tag"
                    key={tag}
                  >
                    {tag}
                  </span>

                ))}

              </div>

              <div className="project-actions">

                <a
                  href="#"
                  className="button"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="button outline"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;