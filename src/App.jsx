import "./App.css";

function App() {
  return (
    <div>
      <header className="hero">
        <h1>Padmasri</h1>
        <p>MCA Student | React Developer | Cyber Security Enthusiast</p>
      </header>

      <section className="section">
        <h2>About Me</h2>
        <p>
          I am an MCA student passionate about Full Stack Web Development,
          React, JavaScript, and Cyber Security. I enjoy building responsive
          web applications and learning new technologies.
        </p>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
          <li>Java</li>
          <li>MySQL</li>
        </ul>
      </section>

      <section className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>AI-Assisted Smart Interview Preparation System</h3>
          <p>
            An AI-based platform that helps students prepare for interviews
            through mock questions and performance analysis.
          </p>
        </div>

        <div className="project-card">
          <h3>Cyber Security Awareness Portal</h3>
          <p>
            A web application that educates users about cyber threats,
            phishing attacks, and online safety.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Contact</h2>
        <p>Email:jjaya6257@gmail.com</p>
        <p>Phone:9342622196</p>
        <p>Location: Tamil Nadu, India</p>
      </section>

      <footer>
        <p>© 2026 Padmasri. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;