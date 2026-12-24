
import { Code2 } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import "./Projects.css";

const projects = [
  {
    title: "Pro Connect",
    category: "Social Networking Platform",
    description:
      "A LinkedIn-inspired social networking platform where users can create profiles, share posts, interact with content, and manage professional connections.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "JWT",
      "Docker"
    ],
    image: "/projects/pro-connect.png",
    github:
      "https://github.com/sujandumre/Building-a-Social-Media-Platform-Linkedin",
    demo: "https://linkedinsocialmedia.vercel.app/",
    featured: true,
  },
  {
    title: "ShopEase",
    category: "E-commerce Application",
    description:
      "A full-stack e-commerce application designed to provide users with a smooth online shopping experience, including product browsing, authentication, cart, and wishlist functionality.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS"
    ],
    image: "/projects/shopease.png",
    github:
      "https://github.com/sujandumre/Ecommerece-Website-",
    demo: null,
    featured: false,
  },
  {
  title: "NEPSE Stock Price Analysis",
  category: "AI-Powered Stock Market Prediction Platform",
  description:
    "An AI-powered NEPSE stock analysis platform integrating LSTM-based stock price prediction with FinBERT financial sentiment analysis to analyze historical market data and forecast stock prices.",
  technologies: [
    "React.js",
    "Node.js",
    "Python",
    "TensorFlow",
    "LSTM",
    "FinBERT",
    "SQL"
  ],
  image: "/projects/nepse.png",
  github:
    "https://github.com/sujandumre/Stock_Market_project",
  demo: null,
  featured: true,
},

{
  title: "LeadFlow",
  category: "Client Lead Management System",
  description:
    "A full-stack client lead management application built to help businesses organize, track, and manage potential customers through a centralized dashboard with lead status updates, notes, and follow-up management.",
  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "Axios",
    "CSS"
  ],
  image: "/projects/leadflow.png",
  github:
    "https://github.com/sujandumre/FUTURE_FS_02-LeadFlow",
  demo: "https://leadflowgeneration.vercel.app/",
  featured: true,
},

];

export const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="section-tag">MY WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Here are some of the projects I've developed
            while learning and building my skills in
            full-stack web development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        

      </div>
    </section>
  );
};
