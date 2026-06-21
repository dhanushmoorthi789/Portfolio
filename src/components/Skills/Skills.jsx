import React, { useRef, useState, useEffect } from "react";
import "./Skills.css";

const SKILLS = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 80 },
  { name: "Bootstrap", level: 80 },
  { name: "React JS", level: 80 },
  { name: "Python", level: 75 },
  { name: "Django", level: 70 },
  { name: "UI/UX", level: 50 },
];

function SkillBar({ name, level, animate }) {
  return (
    <div className="skill">
      <span className="skill-name">{name}</span>
      <div className="bar-base">
        <div
          className="bar-fill"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
      <span className="percentage">{level}%</span>
    </div>
  );
}

export default function Skills() {
  const skillsRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (skillsRef.current && !animated) {
        const top = skillsRef.current.offsetTop - 400;
        if (window.pageYOffset > top) setAnimated(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [animated]);

  return (
    <section className="skills-section" ref={skillsRef}>
      <h1>Skills</h1>
      <hr className="underline" />
      <p>
        A full stack developer combines frontend, backend, database, API, DevOps, and cloud skills with strong
        problem-solving and collaboration abilities to build complete, scalable web applications.
      </p>
      <div className="skills-list">
        {SKILLS.map((skill) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} animate={animated} />
        ))}
      </div>
    </section>
  );
}
