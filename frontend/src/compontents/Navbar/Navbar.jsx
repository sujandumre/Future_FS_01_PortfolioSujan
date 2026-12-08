
// import { useEffect, useState } from "react";
// // import { NavLink } from "react-router-dom";
// import { Moon, Sun, Menu, X, FileText } from "lucide-react";
// import "./Navbar.css";

// export const Navbar = () => {
//   const [isLight, setIsLight] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     document.documentElement.classList.toggle("light-theme", isLight);
//   }, [isLight]);

//   const closeMenu = () => setMenuOpen(false);

//   const navItems = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Projects", path: "/projects" },
//     { name: "Skills", path: "/skills" },
//     { name: "Achievements", path: "/achievements" },
//     { name: "Contacts", path: "/contacts" },
//   ];

// //   <nav className="nav-links">
// //   <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
// //   <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
// //   <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
// //   <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
// //   <a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a>
// //   <a href="#contacts" onClick={() => setMenuOpen(false)}>Contact</a>
// // </nav>

//   return (
//     <header className="navbar">
//       <div className="navbar-container">
//         {/* <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
//           <span>S</span><span>D</span>
//         </NavLink> */}
//         <a href="#home" className="navbar-logo" onClick={closeMenu}>
//   <span>S</span>
//   <span>D</span>
// </a>

//         <button
//           className="mobile-menu-button"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle navigation"
//         >
//           {menuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         <div className={`navbar-content ${menuOpen ? "show-menu" : ""}`}>
//           {/* <nav className="navbar-links">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.name}
//                 to={item.path}
//                 onClick={closeMenu}
//                 className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
//               >
//                 {item.name}
//               </NavLink>
//             ))}
//           </nav> */}
//           <nav className="navbar-links">
//   {navItems.map((item) => (
//     <a
//       key={item.name}
//       href={item.path}
//       onClick={closeMenu}
//       className="nav-link"
//     >
//       {item.name}
//     </a>
//   ))}
// </nav>

//           <div className="navbar-actions">
//             <button
//               className="theme-toggle"
//               onClick={() => setIsLight(!isLight)}
//               aria-label="Toggle theme"
//               title="Toggle theme"
//             >
//               {isLight ? <Sun size={20} /> : <Moon size={20} />}
//             </button>

//             <a
//               href="/resume.pdf"
//               className="resume-button"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Open resume"
//             >
//               <FileText size={17} />
//               <span>Resume</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };




import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X, FileText } from "lucide-react";
import "./Navbar.css";

export const Navbar = () => {
  const [isLight, setIsLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", isLight);
  }, [isLight]);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Projects", path: "#projects" },
    { name: "Skills", path: "#skills" },
    { name: "Achievements", path: "#achievements" },
    { name: "Contacts", path: "#contacts" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <span>Sujan</span>
          <span>.</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navbar Content */}
        <div className={`navbar-content ${menuOpen ? "show-menu" : ""}`}>

          {/* Navigation Links */}
          <nav className="navbar-links">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={closeMenu}
                className="nav-link"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Navbar Actions */}
          <div className="navbar-actions">

            {/* Theme Toggle */}
            <button
              className="theme-toggle"
              onClick={() => setIsLight(!isLight)}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {isLight ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              className="resume-button"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume"
            >
              <FileText size={17} />
              <span>Resume</span>
            </a>

          </div>
        </div>
      </div>
    </header>
  );
};
