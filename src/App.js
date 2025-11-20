// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;




//LEARNING_PATH_SYSTEM


// import React, { useState } from "react";
// import "./App.css";

// const courseData = {
//   React: {
//     beginner: [
//       "React Basics - Official Tutorial",
//       "Understanding JSX and Components",
//       "React State and Props",
//     ],
//     intermediate: [
//       "React Hooks Deep Dive",
//       "React Router for Navigation",
//       "Context API for State Management",
//     ],
//     advanced: [
//       "Performance Optimization in React",
//       "Advanced Patterns and HOCs",
//       "Testing React Applications",
//     ],
//   },
//   JavaScript: {
//     beginner: [
//       "JavaScript Fundamentals",
//       "ES6 Basics",
//       "Working with Functions and Arrays",
//     ],
//     intermediate: [
//       "Asynchronous JavaScript: Promises & Async/Await",
//       "JavaScript Design Patterns",
//       "Working with APIs",
//     ],
//     advanced: [
//       "JavaScript Engine Internals",
//       "Memory Management and Performance",
//       "Advanced Functional Programming",
//     ],
//   },
//   Python: {
//     beginner: [
//       "Python Basics",
//       "Control Structures and Loops",
//       "Functions and Modules",
//     ],
//     intermediate: [
//       "Object-Oriented Programming",
//       "Working with Files and Databases",
//       "Error Handling and Exceptions",
//     ],
//     advanced: [
//       "Decorators and Generators",
//       "Concurrency and Parallelism",
//       "Building REST APIs with Flask/Django",
//     ],
//   },
// };

// function App() {
//   const [preferences, setPreferences] = useState({ subject: "", skillLevel: "" });
//   const [recommendedCourses, setRecommendedCourses] = useState([]);

//   const handleChange = (e) => {
//     setPreferences({ ...preferences, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!preferences.subject || !preferences.skillLevel) {
//       alert("Please select both subject and skill level.");
//       return;
//     }

//     const courses = courseData[preferences.subject][preferences.skillLevel] || [];
//     setRecommendedCourses(courses);
//   };

//   return (
//     <div className="App">
//       <header>
//         <h1>Personalized Learning Path System</h1>
//         <p>No payments, 100% free recommendations.</p>
//       </header>

//       <main>
//         <form onSubmit={handleSubmit} className="form">
//           <label>
//             Subject:
//             <select name="subject" value={preferences.subject} onChange={handleChange}>
//               <option value="">Select subject</option>
//               <option value="React">React</option>
//               <option value="JavaScript">JavaScript</option>
//               <option value="Python">Python</option>
//             </select>
//           </label>

//           <label>
//             Skill Level:
//             <select
//               name="skillLevel"
//               value={preferences.skillLevel}
//               onChange={handleChange}
//             >
//               <option value="">Select level</option>
//               <option value="beginner">Beginner</option>
//               <option value="intermediate">Intermediate</option>
//               <option value="advanced">Advanced</option>
//             </select>
//           </label>

//           <button type="submit">Get Recommendations</button>
//         </form>

//         {recommendedCourses.length > 0 && (
//           <section className="recommendations">
//             <h2>Recommended Courses:</h2>
//             <ul>
//               {recommendedCourses.map((course, index) => (
//                 <li key={index}>{course}</li>
//               ))}
//             </ul>
//           </section>
//         )}
//       </main>

//       <footer>
//         <p>© 2025 Priyanka's and Nupur's Learning Path System - Completely Free</p>
//       </footer>
//     </div>
//   );
// }

// export default App;



// MORE ADVANCED PATH




// final outlook

// import React, { useState } from "react";
// import "./App.css";

// const courseData = {
//   Frontend: {
//     Beginner: [
//       { title: "HTML & CSS Basics", desc: "Start with the foundation of web pages." },
//       { title: "JavaScript Essentials", desc: "Learn how to make your pages interactive." },
//       { title: "Version Control with Git", desc: "Manage your code effectively." },
//     ],
//     Intermediate: [
//       { title: "React Basics", desc: "Build components and dynamic interfaces." },
//       { title: "Responsive Design", desc: "Make your sites look great on any screen." },
//       { title: "State Management", desc: "Handle complex app state with ease." },
//     ],
//     Advanced: [
//       { title: "Advanced React Patterns", desc: "Hooks, context, and performance tuning." },
//       { title: "TypeScript in Frontend", desc: "Add type safety to your JS code." },
//       { title: "Frontend Testing", desc: "Ensure your UI works perfectly." },
//     ],
//   },

//   Backend: {
//     Beginner: [
//       { title: "Node.js Intro", desc: "Learn server-side JavaScript." },
//       { title: "Basic APIs with Express", desc: "Build your first API with routing." },
//       { title: "Intro to REST Architecture", desc: "Understand how web APIs communicate." },
//     ],
//     Intermediate: [
//       { title: "Working with Databases", desc: "Learn MongoDB & PostgreSQL." },
//       { title: "Authentication with JWT", desc: "Secure your backend." },
//       { title: "Error Handling & Middleware", desc: "Improve app reliability and structure." },
//     ],
//     Advanced: [
//       { title: "Scalable Microservices", desc: "Build distributed systems." },
//       { title: "GraphQL APIs", desc: "Advanced API building techniques." },
//       { title: "Caching with Redis", desc: "Optimize performance with caching." },
//     ],
//   },

//   "Full Stack": {
//     Beginner: [
//       { title: "Full Stack Intro", desc: "What is frontend and backend?" },
//       { title: "MERN Stack Basics", desc: "MongoDB, Express, React, Node.js overview." },
//       { title: "Version Control with GitHub", desc: "Collaborate effectively on projects." },
//     ],
//     Intermediate: [
//       { title: "Connecting Frontend to Backend", desc: "APIs and Axios." },
//       { title: "CRUD Apps", desc: "Build full-stack apps with database integration." },
//       { title: "Authentication & Routing", desc: "Manage users and protected routes." },
//     ],
//     Advanced: [
//       { title: "Full Stack Deployment", desc: "Deploy apps on cloud platforms." },
//       { title: "Advanced DevOps", desc: "Docker, CI/CD, and server management." },
//       { title: "Scaling Applications", desc: "Handle high traffic and performance issues." },
//     ],
//   },

//   Database: {
//     Beginner: [
//       { title: "Introduction to Databases", desc: "Learn what databases are and how they work." },
//       { title: "Basic SQL Queries", desc: "Fetch data using SELECT, WHERE, and JOINs." },
//       { title: "Normalization", desc: "Organize data efficiently in relational DBs." },
//     ],
//     Intermediate: [
//       { title: "Advanced SQL & Indexing", desc: "Optimize queries with indexing and relationships." },
//       { title: "MongoDB for Developers", desc: "Work with NoSQL databases effectively." },
//       { title: "Database Triggers & Views", desc: "Create dynamic and automated DB operations." },
//     ],
//     Advanced: [
//       { title: "Database Design & Modeling", desc: "Design schemas for scalable systems." },
//       { title: "Database Security", desc: "Keep your data protected and backed up." },
//       { title: "Sharding & Replication", desc: "Handle large-scale data efficiently." },
//     ],
//   },

//   Java: {
//     Beginner: [
//       { title: "Java Basics", desc: "Learn syntax, variables, and data types." },
//       { title: "OOP in Java", desc: "Understand classes, objects, and inheritance." },
//       { title: "Java Input & Output", desc: "Read and write data effectively." },
//     ],
//     Intermediate: [
//       { title: "Java Collections", desc: "Use lists, maps, and sets efficiently." },
//       { title: "Exception Handling", desc: "Handle errors properly in your code." },
//       { title: "File Handling", desc: "Work with file streams and serialization." },
//     ],
//     Advanced: [
//       { title: "Spring Boot", desc: "Build enterprise-grade REST APIs." },
//       { title: "Multithreading & Concurrency", desc: "Write fast, scalable apps." },
//       { title: "Design Patterns in Java", desc: "Learn reusable software solutions." },
//     ],
//   },

//   React: {
//     Beginner: [
//       { title: "React Introduction", desc: "Understand components and JSX." },
//       { title: "React State & Props", desc: "Pass data and manage app state." },
//       { title: "Event Handling", desc: "Handle user actions and inputs." },
//     ],
//     Intermediate: [
//       { title: "React Router", desc: "Add routing and navigation to your app." },
//       { title: "Hooks & Context", desc: "Manage complex state and global data." },
//       { title: "API Integration", desc: "Fetch and display dynamic data." },
//     ],
//     Advanced: [
//       { title: "Performance Optimization", desc: "Speed up your React apps." },
//       { title: "Testing React Apps", desc: "Use Jest and React Testing Library." },
//       { title: "Server-Side Rendering", desc: "Improve SEO and initial load time." },
//     ],
//   },

//   "Operating System": {
//     Beginner: [
//       { title: "OS Basics", desc: "What is an OS? Learn its functions and types." },
//       { title: "File Management", desc: "Learn how files are stored and managed." },
//       { title: "User Interfaces & Shell", desc: "Introduction to command-line interfaces." },
//     ],
//     Intermediate: [
//       { title: "Process & Memory Management", desc: "Understand how OS manages tasks." },
//       { title: "Shell Scripting", desc: "Automate tasks on Linux systems." },
//       { title: "Scheduling Algorithms", desc: "Learn how tasks are prioritized." },
//     ],
//     Advanced: [
//       { title: "OS Internals", desc: "Dig into kernel, processes, threads." },
//       { title: "Virtual Memory & Paging", desc: "Learn advanced memory management concepts." },
//       { title: "Device Drivers", desc: "Understand hardware-software communication." },
//     ],
//   },

//   "Data Science": {
//     Beginner: [
//       { title: "Python Basics for DS", desc: "Start with Python syntax and logic." },
//       { title: "Math for Data Science", desc: "Linear algebra, probability, statistics." },
//       { title: "Intro to Data Visualization", desc: "Learn charts and graphs with Matplotlib." },
//     ],
//     Intermediate: [
//       { title: "Machine Learning Models", desc: "Train supervised models." },
//       { title: "Data Wrangling", desc: "Transform and clean large datasets." },
//       { title: "Feature Engineering", desc: "Prepare better data for ML models." },
//     ],
//     Advanced: [
//       { title: "Deep Learning with TensorFlow", desc: "Neural networks and beyond." },
//       { title: "Model Deployment", desc: "Deploy ML models to production." },
//       { title: "Natural Language Processing", desc: "Analyze and build language models." },
//     ],
//   },
// };
// function App() {
//   const [domain, setDomain] = useState("");
//   const [level, setLevel] = useState("");
//   const [recommendedCourses, setRecommendedCourses] = useState([]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!domain || !level) {
//       alert("⚠️ Please select both domain and level!");
//       return;
//     }
//     setRecommendedCourses(courseData[domain][level] || []);
//   };

//   return (
//     <div className="App">
//       <header>
//         <h1 className="project-title">🎓 PERSONALIZED LEARNING PATH RECOMMENDATION SYSTEM</h1>
//         <p className="slogan">“Choose Your Path, Master Your Future.”</p>
//       </header>

//       <main>
//         <form onSubmit={handleSubmit} className="form">
//           <label>
//             Select Domain:
//             <select value={domain} onChange={(e) => setDomain(e.target.value)}>
//               <option value="">-- Choose a Domain --</option>
//               {Object.keys(courseData).map((domainKey) => (
//                 <option key={domainKey} value={domainKey}>
//                   {domainKey}
//                 </option>
//               ))}
//             </select>
//           </label>

//           <label>
//             Select Level:
//             <select value={level} onChange={(e) => setLevel(e.target.value)}>
//               <option value="">-- Choose Level --</option>
//               <option value="Beginner">Beginner</option>
//               <option value="Intermediate">Intermediate</option>
//               <option value="Advanced">Advanced</option>
//             </select>
//           </label>

//           <button type="submit">Get Recommendations</button>
//         </form>

//         {recommendedCourses.length > 0 && (
//           <section className="recommendations">
//             <h2>{level} Courses in {domain}</h2>
//             <div className="courses-grid">
//               {recommendedCourses.map((course, i) => (
//                 <div className="course-card" key={i}>
//                   <h3>{course.title}</h3>
//                   <p>{course.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}
//       </main>

//       <footer>
//         <p>© 2025 PERSONALIZED LEARNING RECOMMENDATION SYSTEM | Built by Priyanka & Nupur</p>
//       </footer>
//     </div>
//   );
// }

// export default App;







// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./components/Home";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Auth />} />
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// more additions


// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/login" element={<Auth />} />
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// animations




// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/login" element={<Auth />} />
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Auth />} /> {/* Welcome / Auth page */}
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Auth />} /> {/* Welcome / Auth page */}
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import Auth from "./components/Auth";
// import Courses from "./components/Courses";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/auth" element={<Auth />} />
//         <Route path="/courses" element={<Courses />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Courses from "./components/Courses";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>
    </Router>
  );
}

export default App;
