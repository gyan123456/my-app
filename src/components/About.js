
import React from "react";

function About() {
  return (
    <div style={styles.container}>
      <h1>About Us</h1>
      <p className="description">
        Welcome to My React Application!
      </p>

      <div style={styles.card}>
        <h2>Who We Are</h2>
        <p>
          We are passionate about building modern,
          responsive, and user-friendly web applications
          using React.js.
        </p>
      </div>

      <div style={styles.card}>
        <h2>Our Mission</h2>
        <p>
          Our mission is to create simple, powerful,
          and innovative digital experiences.
        </p>
      </div>

      <h3>Thank you for visiting our website!</h3>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    margin: "20px auto",
    maxWidth: "500px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};

export default About;
