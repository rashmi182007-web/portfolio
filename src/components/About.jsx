import "./About.css";
function About() {
  return (
    <section className="about-section section" id="about">

      <div className="section-heading">

        <p className="eyebrow">
          ABOUT ME
        </p>

        <h2>
          Who I Am
        </h2>

      </div>

      <div className="about-content">

        <figure className="profile-figure">

          <img
            src="https://images.scalebranding.com/letter-r-logo-a614ef90-6f96-46d6-990b-a9802750630d.jpg"
            alt="Rashmitha profile"
          />

          <figcaption>
            Rashmitha — Engineering Student
          </figcaption>

        </figure>

        <div className="about-text">

          <p>
            Hi, I'm Rashmitha, an Information Science
            and Engineering student at Ramaiah University,
            passionate about web development, programming,
            AI, and software development.
          </p>

          <p>
            I enjoy learning new technologies and turning
            ideas into practical, user-friendly applications.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;