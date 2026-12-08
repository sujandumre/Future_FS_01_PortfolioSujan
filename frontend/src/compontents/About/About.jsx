import React from 'react'
// import { NavLink } from "react-router-dom";
import { FaMoon } from "react-icons/fa";
import "./About.css";


export const About =()=> {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-left">
          <span className="section-tag">ABOUT ME</span>

          <h2>
            Full Stack <span>Developer</span>
          </h2>

          <p>
            I'm a passionate Full Stack Developer dedicated to building
            modern, responsive, and user-friendly web applications.
            I enjoy transforming ideas into real-world digital solutions
            using React, Next.js, Django, Python, and JavaScript.
          </p>

          <p>
            Currently pursuing a Bachelor's degree in Computer Engineering,
            I have experience developing full-stack projects, REST APIs,
            and interactive web applications. I focus on writing clean,
            maintainable code and continuously improving my development skills.
          </p>

          <button className="about-btn">
            Download Resume
          </button>
        </div>

        <div className="about-right">

          <div className="stat-card">
            <h3>10+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="stat-card">
  <h3>5+</h3>
  <p>Web Applications</p>
</div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>Technologies Used</p>
          </div>

          <div className="stat-card">
            <h3>2+</h3>
            <p>Years Learning</p>
          </div>

        </div>

      </div>
    </section>
  );
}

// export default About;