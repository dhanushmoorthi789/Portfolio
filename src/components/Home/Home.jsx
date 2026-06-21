import React from "react";
import useTypingEffect from "../../hooks/useTypingEffect";
import "./Home.css";

export default function Home() {
  const typedText = useTypingEffect(["Developer", "Designer"]);

  return (
    <section id="home" className="home-section">
      <div className="hero">
        <div className="hero-text">
          <h1>DHANUSH</h1>
          <p>
            I'm{" "}
            <span className="highlight">
              {typedText}
              <span className="cursor">|</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
