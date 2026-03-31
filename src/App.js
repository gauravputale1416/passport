import React from "react";
import "./index.css";

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav style={styles.nav}>
        <h2>Gaurav</h2>
        <ul style={styles.navList}>
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <img src="https://via.placeholder.com/150" alt="Profile" style={styles.profileImg} />
          <h1>Hello, I'm Gaurav</h1>
          <p>Aspiring Full Stack Developer</p>
        </div>
      </section>

      {/* About */}
      <section style={styles.section}>
        <h2>About Me</h2>
        <p>
          I am a passionate developer working with React, Node.js, and MongoDB.
          I love building real-world projects and improving my skills.
        </p>
      </section>

      {/* Skills */}
      <section style={styles.section}>
        <h2>Skills</h2>
        <ul style={styles.skills}>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Node.js</li>
        </ul>
      </section>

      {/* Projects */}
      <section style={styles.section}>
        <h2>Projects</h2>
        <div style={styles.projectsContainer}>
          <div style={styles.card}>
            <img src="https://via.placeholder.com/300x200" alt="Expense Tracker" style={styles.projectImg} />
            <h3>Expense Tracker</h3>
            <p>React + Context API project</p>
          </div>

          <div style={styles.card}>
            <img src="https://via.placeholder.com/300x200" alt="Github Finder" style={styles.projectImg} />
            <h3>Github Finder</h3>
            <p>React + API project</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={styles.section}>
        <h2>Contact Me</h2>

        <form style={styles.form}>
          <input type="text" placeholder="Name" style={styles.input} />
          <input type="email" placeholder="Email" style={styles.input} />
          <textarea placeholder="Message" style={styles.textarea}></textarea>
          <button style={styles.button}>Send</button>
        </form>
      </section>

    </div>
  );
}

/* Inline Styles */
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
  },
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    background: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)",
    color: "white",
  },
  heroContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
  },
  profileImg: {
    borderRadius: "50%",
    border: "5px solid white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },
  section: {
    padding: "50px 20px",
    textAlign: "center",
    background: "#f8f9fa",
  },
  skills: {
    listStyle: "none",
    padding: 0,
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  projectsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    margin: "10px",
    padding: "20px",
    background: "white",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.3s",
    cursor: "pointer",
  },
  projectImg: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  input: {
    margin: "10px",
    padding: "10px",
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  textarea: {
    margin: "10px",
    padding: "10px",
    width: "250px",
    height: "100px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  button: {
    padding: "10px 20px",
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

export default App;