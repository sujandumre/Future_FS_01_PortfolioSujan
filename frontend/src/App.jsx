


// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import { Navbar } from "./compontents/Navbar/Navbar";
// import { Hero } from "./compontents/hero/Hero";
// import { About } from "./compontents/About/About";
// import { Skills } from "./compontents/Skills/Skills";
// import { Projects } from "./compontents/Projects/Projects";
// import { Achievements } from "./compontents/Achievements/Achievements";
// import { Contact } from "./compontents/Contacts/Contact";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <main>
//         <Routes>
//           <Route path="/" element={<Hero />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/skills" element={<Skills />} />
//           <Route path="/projects" element={<Projects />} />
//           <Route path="/achievements" element={<Achievements />} />
//           <Route path="/contacts" element={<Contact />} />
//         </Routes>
//         <About/>
//         <Projects/>
//         <Skills/>
//         <Achievements/>
//         <Contact/>
//       </main>
//     </BrowserRouter>
//   );
// }
      

// export default App;



import { useEffect, useState } from "react";
import { Footer } from "./compontents/Footer/Footer";
import { Navbar } from "./compontents/Navbar/Navbar";
import { Hero } from "./compontents/hero/Hero";
import { About } from "./compontents/About/About";
import { Skills } from "./compontents/Skills/Skills";
import { Projects } from "./compontents/Projects/Projects";
import { Achievements } from "./compontents/Achievements/Achievements";
import { Contact } from "./compontents/Contacts/Contact";

function App() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar />

      <main>
       <section id="home">
  <Hero />
</section>

<section id="about">
  <About />
</section>

<section id="projects">
  <Projects />
</section>

<section id="skills">
  <Skills />
</section>

<section id="achievements">
  <Achievements />
</section>

<section id="contacts">
  <Contact />
</section>
<Footer />
      </main>

      {showTopButton && (
        <button
          className="scroll-top-button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          {/* ↑ */}
        </button>
      )}
    </>
  );
}

export default App;
