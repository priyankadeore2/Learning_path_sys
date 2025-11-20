import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../App.css";

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = { duration: 0.6, ease: "easeOut" };

function Auth() {
  const [screen, setScreen] = useState("welcome"); // "welcome", "register", "login"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storedUsers, setStoredUsers] = useState({});

  // Load users from localStorage on mount
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || {};
    setStoredUsers(users);
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(storedUsers));
  }, [storedUsers]);

  // Register
  const handleRegister = () => {
    if (!email || !password) {
      alert("Enter email and password to register!");
      return;
    }
    if (storedUsers[email]) {
      alert("❌ This email is already registered!");
      return;
    }
    setStoredUsers({ ...storedUsers, [email]: password });
    alert("✅ Registration successful! Now login.");
    setScreen("login");
  };

  // Login
  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password!");
      return;
    }
    if (storedUsers[email] && storedUsers[email] === password) {
      alert("✅ Login successful! Redirecting to Courses...");
      window.location.href = "/courses";
    } else {
      alert("❌ Invalid credentials!");
    }
  };

  // Welcome screen
  if (screen === "welcome") {
    return (
      <motion.div
        className="auth-page"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={pageTransition}
      >
        <div className="auth-container">
          <motion.div
            className="welcome-box"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="auth-title">Welcome 🎓</h1>
            <div
              className="choice-buttons"
              style={{ display: "flex", gap: "20px", justifyContent: "center" }}
            >
              <motion.button
                className="auth-btn"
                onClick={() => setScreen("register")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Register
              </motion.button>
              <motion.button
                className="auth-btn"
                onClick={() => setScreen("login")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Login
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Register/Login form
  return (
    <motion.div
      className="auth-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="auth-container">
        <motion.div
          className="auth-box"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="auth-title">{screen === "register" ? "📝 Register" : "🔐 Login"}</h1>

          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              screen === "register" ? handleRegister() : handleLogin();
            }}
          >
            <label>
              Email:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </label>
            <label>
              Password:
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </label>

            <motion.button
              type="submit"
              className="auth-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {screen === "register" ? "Register" : "Login"}
            </motion.button>

            <p
              className="toggle-text"
              onClick={() => setScreen(screen === "register" ? "login" : "register")}
            >
              {screen === "register"
                ? "Already have an account? Login here."
                : "Don't have an account? Register here."}
            </p>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Auth;
