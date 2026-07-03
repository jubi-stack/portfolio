import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <p className="contact-subtitle">GET IN TOUCH</p>

      <h2>
        Let's <span>Connect</span>
      </h2>

      <p className="contact-description">
        I am a passionate MERN Stack Developer looking for opportunities in
        GCC countries. I am available for Full-Time Software Developer roles
        and ready to relocate. Feel free to contact me.
      </p>

      <div className="contact-container">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>misriyajubairiyath@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
          <p>+91 9746804225</p>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>Kerala, India</p>
        </div>

        
      </div>

      <div className="contact-buttons">

        <a
          href="mailto:misriyajubairiyath@gmail.com"
          className="btn"
        >
          Email Me
        </a>

        <a
          href="/Jubi_resume (1).pdf"
          target="_blank"
          className="btn-outline"
        >
          View Resume
        </a>

      </div>

    </section>
  );
}

export default Contact;