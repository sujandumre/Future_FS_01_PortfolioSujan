


import "./Hero.css";

export const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Left Content */}
      <div className="hero-content">

        <span className="hero-badge">Hello! I'm</span>

        <h1 className="hero-title">
          Sujan<span> Dumre</span>
        </h1>

        <h2 className="hero-subtitle">
          Software Engineer | Full Stack Developer 
        </h2>

        <p className="hero-description">
          Hi, I'm Sujan Dumre — a Software Engineer based in Kathmandu, Nepal. I build modern, responsive, and scalable web applications, combining intuitive user experiences with powerful backend solutions to bring ideas to life.
        </p>

        <div className="hero-buttons">
          {/* <Link to="/contacts" className="hero-button primary">
            Contact Me
          </Link>

          <Link to="/projects" className="hero-button secondary">
            View Projects
          </Link> */}

          <a href="#contacts" className="hero-button primary">
             Contact Me
          </a>

         <a href="#projects" className="hero-button secondary">
             View Projects
          </a>
        </div>

      </div>

      {/* Right Profile Image */}
      <div className="hero-image-container">
        <div className="hero-image-glow"></div>

        <div className="hero-image">
          <img
            src="/profile1.png"
            alt="Sujan Dumre - Full Stack Developer"
          />
        </div>
      </div>

    </section>
  );
};
