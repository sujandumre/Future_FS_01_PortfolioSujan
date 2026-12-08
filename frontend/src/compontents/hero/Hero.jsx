
// import { Link } from "react-router-dom";
// import "./Hero.css";


// export const Hero = () => {
//   return (
//     <section className="hero">
//       <div className="hero-content">

//         <span className="hero-badge">Hello! I'm</span>

//         <h1 className="hero-title">
//           Sujan<span> Dumre</span>
//         </h1>

//         <h2 className="hero-subtitle">Full-Stack Developer</h2>

//         <p className="hero-description">
//           Building elegant solutions to complex problems with
//           modern technologies.
//         </p>

//         <div className="hero-buttons">
//           <a href="#contacts" className="hero-button primary">
//             Contact Me
//           </a>

//           <a href="#projects" className="hero-button secondary">
//             View Projects
//           </a>
//         </div>
//       </div>

//       <div className="hero-code-card">
//         {/* Keep your existing developer code-card JSX here */}

//       </div>
//     </section>
    

    
//   );

// };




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
          Full-Stack Developer
        </h2>

        <p className="hero-description">
          Building elegant solutions to complex problems with
          modern technologies.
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
