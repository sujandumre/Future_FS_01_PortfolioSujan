
import {
  GraduationCap,
  Code2,
  Rocket,
  Cloud,
  Award,
} from "lucide-react";

import "./Achievements.css";

const achievements = [
  {
    icon: GraduationCap,
    title: "Computer Engineering",
    category: "Education",
    description:
      "Pursuing a B.Tech in Computer Engineering at Kathford International College of Engineering and Management.",
    year: "Final Year",
  },
  {
    icon: Code2,
    title: "Full-Stack Projects",
    category: "Development",
    description:
      "Built full-stack applications including Pro Connect, ShopEase, and Wanderlust using modern web technologies.",
    year: "Project Milestone",
  },
  {
    icon: Rocket,
    title: "Pro Connect",
    category: "Featured Project",
    description:
      "Developed a LinkedIn-inspired social networking platform with authentication, connections, posts, likes, and comments.",
    year: "Portfolio Project",
  },
  {
    icon: Cloud,
    title: "Exploring DevOps",
    category: "Continuous Learning",
    description:
      "Expanding my technical knowledge through Linux, Docker, containerization, and CI/CD practices.",
    year: "Currently Learning",
  },
];

export const Achievements = () => {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">

        <div className="achievements-heading">
          <span className="section-tag">MY JOURNEY</span>
          <h2>
            Achievements & <span>Milestones</span>
          </h2>
          <p>
            My educational journey, development experience,
            and continuous learning milestones.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="achievement-card" key={index}>
                <div className="achievement-top">
                  <div className="achievement-icon">
                    <Icon size={25} />
                  </div>

                  <span className="achievement-year">
                    {item.year}
                  </span>
                </div>

                <span className="achievement-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
