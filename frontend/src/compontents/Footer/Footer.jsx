
import "./Footer.css";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Achievements", path: "#achievements" },
    { name: "Contact", path: "#contacts" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Sujan<span>.</span>
            </a>

            <p>
              Full-Stack Developer & Computer Engineering Student.
              Building modern web applications and exploring
              DevOps and Cloud technologies.
            </p>
          </div>

          {/* Navigation */}
          <nav className="footer-nav">
            {footerLinks.map((link) => (
              <a key={link.name} href={link.path}>
                {link.name}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            className="footer-top-button"
            onClick={scrollToTop}
          >
            BACK TO TOP <span>↑</span>
          </button>

        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Sujan Dumre. All rights reserved.Built for high availability and performance.
          </p>

          <div className="footer-bottom-right">
            <a
              href="https://www.sujandumre.com.np/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Personal Site↗
            </a>

            <span>•</span>

            <span>Lalitpur, Nepal</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
