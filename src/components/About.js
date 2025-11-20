// ✅ src/components/About.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = { duration: 0.6, ease: "easeOut" };

function About() {
  const navigate = useNavigate();

  return (
    <>
      {/* ✅ Persistent Navbar */}
      <Navbar />

      {/* ✅ Animated Page Container */}
      <motion.div
        className="page-content about-page"
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <motion.div
          className="about-box"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="about-title">📘 About the Project</h1>

          <p className="about-text">
            The <strong>Personalized Learning Path Recommendation System</strong> is designed to help
            students discover the best learning path for their goals. It dynamically suggests
            courses based on user-selected <strong>domain</strong> and <strong>skill level</strong> —
            Beginner, Intermediate, or Advanced.
          </p>

          <h2 className="about-heading">🎯 Project Objective</h2>
          <p className="about-text">
            To simplify the learning journey by providing tailored course recommendations that
            enhance productivity and ensure continuous skill growth in the rapidly evolving digital world.
          </p>

          <h2 className="about-heading">👩‍💻 Team Members</h2>
          <ul className="about-list">
            <li>👩‍💻 <strong>Partner 1:</strong> Priyanka Deore</li>
            <li>👩‍💻 <strong>Partner 2:</strong> Nupur Khade</li>
          </ul>

          <h2 className="about-heading">🏫 Institution</h2>
          <p className="about-text">
            <strong>Modern College of Arts, Science and Commerce</strong><br />
            Ganeshkhind, Pune<br />
            <em>Pursuing TYBCA (Science)</em>
          </p>

          <h2 className="about-heading">🧠 Future Scope</h2>
          <p className="about-text">
            In the future, this system can be enhanced using AI-driven recommendations based on user
            behavior and performance analytics — creating a more adaptive and intelligent learning experience.
          </p>

          <div className="about-buttons">
            <motion.button
              className="back-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={(a) => navigate("/")}
            >
              ⬅️ Back to Home
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

export default About;
