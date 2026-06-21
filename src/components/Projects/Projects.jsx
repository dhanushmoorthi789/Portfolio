import React, { useState } from "react";
import "./Projects.css";

import todoImg from "../../assets/to-do.png";
import weatherImg from "../../assets/weather.png";
import quizImg from "../../assets/quiz.png";
import flamesImg from "../../assets/flames.png";
import expenseImg from "../../assets/expense.png";
import movieImg from "../../assets/movie.png";
import touristImg from "../../assets/tourist.png";
import electromartImg from "../../assets/electromart.png";
import hotelImg from "../../assets/hotel.png";
import convosphereImg from "../../assets/convosphere.png"; 
import nexcartImg from "../../assets/nexcart.png";
import libraryImg from "../../assets/libraryos.png"; 

const PROJECTS = [
  {
    category: "js",
    title: "To-Do List App",
    desc: "Task management application with add, edit, delete, and completion tracking features using JavaScript.",
    code: "https://github.com/dhanushmoorthi789/ToDo-app",
    demo: "https://to-do-app-ivory-theta.vercel.app/",
    img: todoImg,
  },

  {
    category: "js",
    title: "Weather App",
    desc: "Real-time weather application displaying temperature, humidity, and forecast data using weather APIs.",
    code: "https://github.com/dhanushmoorthi789/Weather-app",
    demo: "https://weather-app-tau-topaz-7eweabtrc5.vercel.app/",
    img: weatherImg,
  },

  {
    category: "js",
    title: "Quiz App",
    desc: "Interactive quiz application with multiple-choice questions, score tracking, and instant result feedback.",
    code: "https://github.com/dhanushmoorthi789/Quiz-app",
    demo: "https://quiz-app-mauve-zeta-64.vercel.app/",
    img: quizImg,
  },

  {
    category: "js",
    title: "Flames App",
    desc: "Fun relationship prediction application based on the classic FLAMES game with dynamic JavaScript interactions.",
    code: "https://github.com/dhanushmoorthi789/Flames-app",
    demo: "https://flames-app-green.vercel.app/",
    img: flamesImg,
  },

  {
    category: "js",
    title: "Expense Tracker App",
    desc: "Expense management application to track income, expenses, balance, and financial history efficiently.",
    code: "https://github.com/dhanushmoorthi789/Expence_Tracker-app",
    demo: "https://expence-tracker-app-topaz.vercel.app/",
    img: expenseImg,
  },

  {
    category: "react",
    title: "Movie App",
    desc: "Movie browsing platform with search functionality, ratings, trailers, and detailed movie information.",
    code: "https://github.com/dhanushmoorthi789/Movie-site",
    demo: "https://moviedha.netlify.app/",
    img: movieImg,
  },

  {
    category: "react",
    title: "Tourist App",
    desc: "Travel and tourism website showcasing popular destinations and trip planning across India.",
    code: "https://github.com/dhanushmoorthi789/Travel-To-India",
    demo: "https://traveltogoindia.netlify.app/",
    img: touristImg,
  },

  {
    category: "react",
    title: "Electromart App",
    desc: "E-commerce website for selling electronic products with modern UI.",
    code: "https://github.com/dhanushmoorthi789/Electromart-app",
    demo: "https://electromart-frd.netlify.app/",
    img: electromartImg,
  },

  {
    category: "python",
    title: "Hotel Management App",
    desc: "Hotel management system with room booking, customer records and billing.",
    code: "https://github.com/dhanushmoorthi789/hotel-management",
    demo: null,
    img: hotelImg,
  },


  {
    category: "fullstack",
    title: "NexCart ",
    desc: "Full-stack e-commerce app with product catalog, cart, and order management.",
    img: nexcartImg,

    code: [
      {
        label: "Frontend Code",
        link: "https://github.com/dhanushmoorthi789/Nexcart",
      },
      {
        label: "Backend Code",
        link: "https://github.com/dhanushmoorthi789/Nexcart-backend",
      },
    ],

    demo: [
      {
        label: "Frontend View",
        link: "https://nexcarte.netlify.app/",
      },
      {
        label: "Backend API",
        link: "https://nexcart-backend-zjl5.onrender.com",
      },
    ],
  },
  {
    category: "fullstack",
    title: "ConvoSphere ",
    desc: "Full-stack real-time chat app with user authentication and messaging.",
    img: convosphereImg,

    code: [
      {
        label: "Frontend Code",
        link: "https://github.com/dhanushmoorthi789/ConvoSphere",
      },
      {
        label: "Backend Code",
        link: "https://github.com/dhanushmoorthi789/ConvoSphere-backend",
      },
    ],

    demo: [
      {
        label: "Frontend View",
        link: "https://convosphere-msg.netlify.app/",
      },
      {
        label: "Backend API",
        link: "https://convosphere-backend-w8k8.onrender.com",
      },
    ],
  },
  {
    category: "fullstack",
    title: "LibraryOS ",
    desc: "Full-stack library management system for tracking books and members.",
    img: libraryImg,

    code: [
      {
        label: "Frontend Code",
        link: "https://github.com/dhanushmoorthi789/LibraryOS",
      },
      {
        label: "Backend Code",
        link: "https://github.com/dhanushmoorthi789/LibraryOS-backend",
      },
    ],

    demo: [
      {
        label: "Frontend View",
        link: "https://libraryos-mng.netlify.app/",
      },
      {
        label: "Backend API",
        link: "https://libraryos-backend-lo1j.onrender.com",
      },
    ],
  },
];

const FILTERS = ["all", "js", "react", "python", "fullstack"];

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`portfolio-item ${hovered ? "hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={project.img} alt={project.title} />

      <div className={`overlay ${hovered ? "visible" : ""}`}>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>

        <div className="btn-group">
          {Array.isArray(project.code) && Array.isArray(project.demo) ? (
            // Fullstack layout: pair each code link with its matching demo link
            // Row 1: Frontend Code | Frontend View
            // Row 2: Backend Code  | Backend API
            project.code.map((item, index) => (
              <div className="btn-row" key={index}>
                <a
                  href={item.link}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>

                {project.demo[index] && (
                  <a
                    href={project.demo[index].link}
                    className="btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.demo[index].label}
                  </a>
                )}
              </div>
            ))
          ) : (
            <div className="btn-row">
              {/* Code button */}
              <a
                href={project.code}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                Code
              </a>

              {/* Demo button */}
              {project.demo && (
                <a
                  href={project.demo}
                  className="btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filtered = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="project" className="portfolio-section">
      <h2>Projects</h2>

      <hr className="underline" />

      <p>
        Full stack projects showcase frontend UI, backend logic,
        database management, API integration and deployment.
      </p>

      <div className="filter-menu">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${
              filter === f ? "active" : ""
            }`}
            onClick={() => setFilter(f)}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filtered.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}
