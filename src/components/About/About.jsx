import React from "react";
import "./About.css";
import profilePic from "../../assets/cartoon-boy.png";

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About</h2>
      <div className="underline" />

      <p className="intro">
        I am a Python full-stack developer skilled in building complete web applications, combining expertise in both
        front-end and back-end development, database management, and deployment of scalable solutions.
      </p>

      <div className="about-content">
        {/* Left: Image */}
        <div className="about-img">
          <img
            src={profilePic}
            alt="profile"
          />
        </div>

        {/* Right: Title + Description + Info Grid */}
        <div className="about-info">
          <h3>FULL STACK DEVELOPER</h3>
          <p className="about-desc">
            As a Python full-stack developer, I have a versatile skill set that allows me to manage the entire
            spectrum of web application development. I specialize in developing user-friendly front-end interfaces
            using HTML, CSS, and JavaScript frameworks like React.js, while also creating robust backend systems
            using Python frameworks such as Django, Flask, or FastAPI.
          </p>

          <div className="info-grid">
            <ul>
              <li><i className="fas fa-chevron-right" /><strong>Birthday:</strong> 11 Sep 2003</li>
              <li><i className="fas fa-chevron-right" /><strong>Website:</strong> dhanushport-folio.netlify.app</li>
              <li><i className="fas fa-chevron-right" /><strong>Phone:</strong> +91 79046 24375</li>
              <li><i className="fas fa-chevron-right" /><strong>City:</strong> Erode, Tamil Nadu</li>
            </ul>
            <ul>
              <li><i className="fas fa-chevron-right" /><strong>Age:</strong> 23</li>
              <li><i className="fas fa-chevron-right" /><strong>Degree:</strong> UG</li>
              <li><i className="fas fa-chevron-right" /><strong>Email:</strong> dhanushmoorthi789@gmail.com</li>
              <li><i className="fas fa-chevron-right" /><strong>Freelance:</strong> Available</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom description — full width below image+info */}
      <p className="bottom-text">
        I believe that efficient full-stack development combines technology mastery with a focus on user
        experience and code quality. I enjoy building feature-rich, scalable applications that solve real-world
        problems while maintaining clean, maintainable, and documented code.
      </p>
    </section>
  );
}