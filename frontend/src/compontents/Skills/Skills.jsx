
import {
  Code2,
  Server,
  Database,
  Wrench,
  Cloud,
  Terminal
} from "lucide-react";

import "./Skills.css";

const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and REST APIs.",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "REST APIs",
      "JWT Authentication"
    ]
  },
  {
    title: "Database",
    description: "Managing and designing application databases.",
    icon: Database,
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Mongoose"
    ]
  },
  {
    title: "Programming Languages",
    description: "Writing efficient and maintainable code.",
    icon: Terminal,
    skills: [
      "JavaScript",
      "Python",
      "C++",
      "SQL",
    ]
  },
  {
    title: "Tools & Technologies",
    description: "Development tools and collaboration workflows.",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Vite",
      "NPM"
    ]
  },
  {
    title: "DevOps & Cloud",
    description: "Learning modern deployment and infrastructure tools.",
    icon: Cloud,
    skills: [
      "Linux/ Bash Shell",
      "GitHub Actions",
      "Docker",
      "Docker Compose",
      "CI/CD",
      "Nginx",
      "Kubernetes",
      "AWS",
      "Prometheus & Grafana"
    ]
  }
];

export const Skills = () => {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-tag">MY EXPERTISE</span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use to transform ideas
            into functional and scalable applications.
          </p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                className="skill-card"
                key={category.title}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="skill-icon">
                  <Icon size={26} />
                </div>

                <h3>{category.title}</h3>

                <p className="skill-description">
                  {category.description}
                </p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
