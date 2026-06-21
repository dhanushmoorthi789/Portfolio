import React from "react";
import "./Sidebar.css";
import profilePic from "../../assets/cartoon-boy.png";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: "fa-home" },
  { id: "about", label: "About", icon: "fa-user" },
  { id: "resume", label: "Resume", icon: "fa-file" },
  { id: "project", label: "Project", icon: "fa-briefcase" },
  { id: "contact", label: "Contact", icon: "fa-envelope" },
];

const SOCIAL = [
  { icon: "fab fa-linkedin", href: "https://www.linkedin.com/in/dhanushmoorthi-m-m" },
  { icon: "fa-brands fa-github", href: "https://github.com/dhanushmoorthi789" },
  { icon: "fa-brands fa-telegram", href: "https://t.me/Dhanushmoorthi" },
  { icon: "fab fa-facebook", href: "https://www.facebook.com/share/17c2h1qWPe/" },
  { icon: "fab fa-instagram", href: "https://www.instagram.com/mr_.romantic._killer?igsh=NjUyeThuc2N4dW1l" },
];

export default function Sidebar({ activeSection, onNavClick, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Profile */}
      <div className="profile">
        <img
          src={profilePic}
          alt="Profile"
        />
        <h2>DHANUSH</h2>
      </div>

      {/* Social Icons */}
      <div className="social-icons">
        {SOCIAL.map((s) => (
          <a key={s.icon} href={s.href} className="social-link">
            <i className={`fab ${s.icon}`} />
          </a>
        ))}
      </div>

      {/* Navigation */}
      <nav className="menu">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-link ${activeSection === item.id ? "active" : ""}`}
            onClick={() => onNavClick(item.id)}
          >
            <i className={`fas ${item.icon}`} />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
