import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <p className="project-sub">MY PROJECTS</p>

      <h2>
        Featured <span>Projects</span>
      </h2>

      <div className="project-container">

        <div className="project-card">

          <h3>Camera Gadget Rental Platform</h3>

          <p>
            A Full Stack MERN application for renting camera gadgets with
            secure JWT authentication, Razorpay payment integration,
            booking management, admin dashboard and responsive UI.
          </p>

          <div className="tech">
            <span>React.js</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>JWT</span>
            <span>Razorpay</span>
          </div>

          <div className="buttons">

            <a
              href="https://camera-front-seven.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>

          
          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;