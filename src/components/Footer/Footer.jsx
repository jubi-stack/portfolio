import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2>Jubairiyath Misriya</h2>

      <p className="footer-text">
        Full Stack Developer (MERN)
      </p>

      <div className="social-links">

        <a
          href="https://github.com/jubi-stack"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/jubairiyath-misriya"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:misriyajubairiyath@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <p className="copy">
        © 2026 Jubairiyath Misriya. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;