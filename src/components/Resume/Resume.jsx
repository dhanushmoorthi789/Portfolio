import React from "react";
import "./Resume.css";
import resumePdf from "../../assets/Dhanush M M .pdf";

const education = [
  {
    school: "KSR Institute for Engineering and Technology",
    period: "2021 – 2025",
    detail: "B.Tech – Information Technology",
    score: "CGPA – 6.89",
  },
  {
    school: "Vishveswaraya Higher Secondary School",
    period: "2020 – 2021",
    detail: "HSC – Tamil Nadu State Board",
    score: "Percentage – 77.5%",
  },
  {
    school: "Government Higher Secondary School",
    period: "2018 – 2019",
    detail: "SSLC – Tamil Nadu State Board",
    score: "Percentage – 68.4%",
  },
];

const internships = [
  { role: "Web Development", company: "TechForge", period: "June 2023 – July 2023" },
  { role: "Salesforce Developer", company: "Salesforce", period: "November 2023 – December 2023" },
  { role: "Python Developer", company: "Mayura Software Solutions", period: "June 2024 – July 2024" },
];

const certifications = [
  "Python Full Stack Development – IDM Techpark",
  "AWS S3 Basics – Coursera",
  "Java Basics – DigiLabs",
  "Python Basics – DigiLabs"
];

const activities = [
  "Participated in more than 3 workshops based on current trends",
  "Participated in technical events and paper presentations",
];

export default function Resume() {
  return (
    <section id="resume" className="resume-section">
      <h1 className="head">Resume</h1>
      <hr className="underline" />

      <div className="resume-list">
        {/* Left Column */}
        <div className="left">
          <div className="resume-block">
            <h2>Career Objective</h2>
            <p>
              To obtain an opportunity where I can make the best use of my potential and contribute
              to the growth of the organization as well as my personal development.
            </p>
          </div>

          <div className="resume-block">
            <h2>Education</h2>
            {education.map((edu) => (
              <div className="timeline-item" key={edu.school}>
                <div className="timeline-dot" />
                <h3>{edu.school}</h3>
                <span className="period">{edu.period}</span>
                <p>{edu.detail}</p>
                <p>{edu.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="right">
          <div className="resume-block">
            <h2>Internships</h2>
            <ul>
              {internships.map((i) => (
                <li key={i.role}>
                  {i.role} – {i.company} <br />
                  <span className="period">{i.period}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="resume-block">
            <h2>Co-Curricular Activities</h2>
            <ul>
              {activities.map((a, idx) => <li key={idx}>{a}</li>)}
            </ul>
          </div>

          <div className="resume-block">
            <h2>Certifications</h2>
            <ul>
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Download / View Buttons */}
      <div className="download">
        <a href={resumePdf} className="download-btn" target="_blank" rel="noreferrer">
          <i className="fa-solid fa-eye" /> View
        </a>
        <a href={resumePdf} className="download-btn" download="Dhanush M M.pdf">
          <i className="fa-regular fa-circle-down" /> Download
        </a>
      </div>
    </section>
  );
}
