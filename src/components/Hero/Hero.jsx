import "./Hero.css";
 import heroImg from "../../assets/jubiphoto.jpeg";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <p className="small-title">HELLO I'M</p>

        <h1>
          Jubairiyath
          <br />
          <span>Misriya</span>
        </h1>

        <h3>Full Stack Developer (MERN)</h3>

        <p className="description">
          Passionate Full Stack Developer with hands-on experience in
          React.js, Node.js, Express.js and MongoDB.
          I build modern, responsive and scalable web applications.
        </p>

        <div className="buttons">

          <a href="#projects" className="btn">
            View Projects
          </a>

          <a
            href="/resume.pdf"
            className="btn2"
            target="_blank"
          >
            Download CV
          </a>

        </div>

      </div>

      <div className="hero-right">

        <img src={heroImg} alt="profile" />

      </div>

    </section>
  );
}

export default Hero;