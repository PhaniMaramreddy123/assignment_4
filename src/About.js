import React from "react";

export default function About() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>About Us</h1>

      {/* New Image */}
      <img
        src="https://images.unsplash.com/photo-1485217988980-11786ced9454"
        alt="Developers working"
        style={{
          width: "350px",
          borderRadius: "12px",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      />

      {/* Updated Section 1 */}
      <h2>Who We Are</h2>
      <p>
        We are a team of enthusiastic learners exploring modern web development.
        Our goal is to understand real-world problem solving through hands-on
        projects and collaborative learning.
      </p>

      {/* Updated Section 2 */}
      <h2>What We Do</h2>
      <p>
        We build responsive and interactive web applications using the latest
        front-end technologies. Our learning path includes concepts like state
        management, routing, component reusability, and UI/UX best practices.
      </p>

      {/* Updated Section 3 */}
      <h2>Technologies We Use</h2>
      <ul>
        <li>React & React Router</li>
        <li>JavaScript ES6+</li>
        <li>Tailwind CSS & Styled Components</li>
        <li>Node.js (Basics)</li>
        <li>Git & GitHub</li>
      </ul>

      {/* New Section */}
      <h2>Our Vision</h2>
      <p>
        Our vision is to grow as full-stack developers who can create meaningful,
        high-performance, and scalable applications that solve real problems.
      </p>
    </div>
  );
}
