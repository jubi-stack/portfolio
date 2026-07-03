import "./Skills.css";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Bootstrap",
  "Git",
  "GitHub"
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <p className="skill-sub">MY SKILLS</p>

      <h2>
        Technical <span>Skills</span>
      </h2>

      <div className="skill-grid">

        {skills.map((item,index)=>(
          <div className="skill-card" key={index}>
            {item}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;