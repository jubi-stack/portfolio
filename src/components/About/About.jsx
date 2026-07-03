import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-left">

        <p className="about-title">ABOUT ME</p>

        <h2>
          Passionate <span>MERN Stack</span>
          <br />
          Developer
        </h2>

        <p>
          Hello! I'm <strong>Jubairiyath Misriya</strong>, a passionate
          Full Stack Developer specializing in the MERN Stack.
        </p>

        <p>
          I have hands-on experience building responsive web applications
          using React.js, Node.js, Express.js and MongoDB. I enjoy creating
          modern, user-friendly and scalable applications with clean code.
        </p>

        <p>
          I have completed professional training in MERN Stack Development
          and Python Full Stack Development. I am currently looking for an
          opportunity where I can contribute, learn and grow as a Software
          Developer.
        </p>

      </div>

      <div className="about-right">

        <div className="about-card">

          <h3>Current Status</h3>

          <h1>Fresher</h1>

          <p>Open To Work</p>

          <hr />

          <h4>Location</h4>

          <p>Kerala, India</p>

          <hr />

          <h4>Preferred Location</h4>

          <p>Dubai / UAE</p>

        </div>

      </div>

    </section>
  );
}

export default About;