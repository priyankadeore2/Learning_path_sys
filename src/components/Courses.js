


// // import React, { useState } from "react";
// // import "../App.css";


// // const courseData = {
// //   Frontend: {
// //     Beginner: [
// //       { title: "HTML & CSS Basics", desc: "Start with the foundation of web pages." },
// //       { title: "JavaScript Essentials", desc: "Learn how to make your pages interactive." },
// //       { title: "Version Control with Git", desc: "Manage your code effectively." },
// //     ],
// //     Intermediate: [
// //       { title: "React Basics", desc: "Build components and dynamic interfaces." },
// //       { title: "Responsive Design", desc: "Make your sites look great on any screen." },
// //       { title: "State Management", desc: "Handle complex app state with ease." },
// //     ],
// //     Advanced: [
// //       { title: "Advanced React Patterns", desc: "Hooks, context, and performance tuning." },
// //       { title: "TypeScript in Frontend", desc: "Add type safety to your JS code." },
// //       { title: "Frontend Testing", desc: "Ensure your UI works perfectly." },
// //     ],
// //   },

// //   Backend: {
// //     Beginner: [
// //       { title: "Node.js Intro", desc: "Learn server-side JavaScript." },
// //       { title: "Basic APIs with Express", desc: "Build your first API with routing." },
// //       { title: "Intro to REST Architecture", desc: "Understand how web APIs communicate." },
// //     ],
// //     Intermediate: [
// //       { title: "Working with Databases", desc: "Learn MongoDB & PostgreSQL." },
// //       { title: "Authentication with JWT", desc: "Secure your backend." },
// //       { title: "Error Handling & Middleware", desc: "Improve app reliability and structure." },
// //     ],
// //     Advanced: [
// //       { title: "Scalable Microservices", desc: "Build distributed systems." },
// //       { title: "GraphQL APIs", desc: "Advanced API building techniques." },
// //       { title: "Caching with Redis", desc: "Optimize performance with caching." },
// //     ],
// //   },

// //   "Full Stack": {
// //     Beginner: [
// //       { title: "Full Stack Intro", desc: "What is frontend and backend?" },
// //       { title: "MERN Stack Basics", desc: "MongoDB, Express, React, Node.js overview." },
// //       { title: "Version Control with GitHub", desc: "Collaborate effectively on projects." },
// //     ],
// //     Intermediate: [
// //       { title: "Connecting Frontend to Backend", desc: "APIs and Axios." },
// //       { title: "CRUD Apps", desc: "Build full-stack apps with database integration." },
// //       { title: "Authentication & Routing", desc: "Manage users and protected routes." },
// //     ],
// //     Advanced: [
// //       { title: "Full Stack Deployment", desc: "Deploy apps on cloud platforms." },
// //       { title: "Advanced DevOps", desc: "Docker, CI/CD, and server management." },
// //       { title: "Scaling Applications", desc: "Handle high traffic and performance issues." },
// //     ],
// //   },

// //   Database: {
// //     Beginner: [
// //       { title: "Introduction to Databases", desc: "Learn what databases are and how they work." },
// //       { title: "Basic SQL Queries", desc: "Fetch data using SELECT, WHERE, and JOINs." },
// //       { title: "Normalization", desc: "Organize data efficiently in relational DBs." },
// //     ],
// //     Intermediate: [
// //       { title: "Advanced SQL & Indexing", desc: "Optimize queries with indexing and relationships." },
// //       { title: "MongoDB for Developers", desc: "Work with NoSQL databases effectively." },
// //       { title: "Database Triggers & Views", desc: "Create dynamic and automated DB operations." },
// //     ],
// //     Advanced: [
// //       { title: "Database Design & Modeling", desc: "Design schemas for scalable systems." },
// //       { title: "Database Security", desc: "Keep your data protected and backed up." },
// //       { title: "Sharding & Replication", desc: "Handle large-scale data efficiently." },
// //     ],
// //   },

// //   Java: {
// //     Beginner: [
// //       { title: "Java Basics", desc: "Learn syntax, variables, and data types." },
// //       { title: "OOP in Java", desc: "Understand classes, objects, and inheritance." },
// //       { title: "Java Input & Output", desc: "Read and write data effectively." },
// //     ],
// //     Intermediate: [
// //       { title: "Java Collections", desc: "Use lists, maps, and sets efficiently." },
// //       { title: "Exception Handling", desc: "Handle errors properly in your code." },
// //       { title: "File Handling", desc: "Work with file streams and serialization." },
// //     ],
// //     Advanced: [
// //       { title: "Spring Boot", desc: "Build enterprise-grade REST APIs." },
// //       { title: "Multithreading & Concurrency", desc: "Write fast, scalable apps." },
// //       { title: "Design Patterns in Java", desc: "Learn reusable software solutions." },
// //     ],
// //   },

// //   React: {
// //     Beginner: [
// //       { title: "React Introduction", desc: "Understand components and JSX." },
// //       { title: "React State & Props", desc: "Pass data and manage app state." },
// //       { title: "Event Handling", desc: "Handle user actions and inputs." },
// //     ],
// //     Intermediate: [
// //       { title: "React Router", desc: "Add routing and navigation to your app." },
// //       { title: "Hooks & Context", desc: "Manage complex state and global data." },
// //       { title: "API Integration", desc: "Fetch and display dynamic data." },
// //     ],
// //     Advanced: [
// //       { title: "Performance Optimization", desc: "Speed up your React apps." },
// //       { title: "Testing React Apps", desc: "Use Jest and React Testing Library." },
// //       { title: "Server-Side Rendering", desc: "Improve SEO and initial load time." },
// //     ],
// //   },

// //   "Operating System": {
// //     Beginner: [
// //       { title: "OS Basics", desc: "What is an OS? Learn its functions and types." },
// //       { title: "File Management", desc: "Learn how files are stored and managed." },
// //       { title: "User Interfaces & Shell", desc: "Introduction to command-line interfaces." },
// //     ],
// //     Intermediate: [
// //       { title: "Process & Memory Management", desc: "Understand how OS manages tasks." },
// //       { title: "Shell Scripting", desc: "Automate tasks on Linux systems." },
// //       { title: "Scheduling Algorithms", desc: "Learn how tasks are prioritized." },
// //     ],
// //     Advanced: [
// //       { title: "OS Internals", desc: "Dig into kernel, processes, threads." },
// //       { title: "Virtual Memory & Paging", desc: "Learn advanced memory management concepts." },
// //       { title: "Device Drivers", desc: "Understand hardware-software communication." },
// //     ],
// //   },

// //   "Data Science": {
// //     Beginner: [
// //       { title: "Python Basics for DS", desc: "Start with Python syntax and logic." },
// //       { title: "Math for Data Science", desc: "Linear algebra, probability, statistics." },
// //       { title: "Intro to Data Visualization", desc: "Learn charts and graphs with Matplotlib." },
// //     ],
// //     Intermediate: [
// //       { title: "Machine Learning Models", desc: "Train supervised models." },
// //       { title: "Data Wrangling", desc: "Transform and clean large datasets." },
// //       { title: "Feature Engineering", desc: "Prepare better data for ML models." },
// //     ],
// //     Advanced: [
// //       { title: "Deep Learning with TensorFlow", desc: "Neural networks and beyond." },
// //       { title: "Model Deployment", desc: "Deploy ML models to production." },
// //       { title: "Natural Language Processing", desc: "Analyze and build language models." },
// //     ],
// //   },
// // };
// // function App() {
// //   const [domain, setDomain] = useState("");
// //   const [level, setLevel] = useState("");
// //   const [recommendedCourses, setRecommendedCourses] = useState([]);

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!domain || !level) {
// //       alert("⚠️ Please select both domain and level!");
// //       return;
// //     }
// //     setRecommendedCourses(courseData[domain][level] || []);
// //   };

// //   return (
// //     <div className="App">
// //       <header>
// //         <h1 className="project-title">🎓 PERSONALIZED LEARNING PATH RECOMMENDATION SYSTEM</h1>
// //         <p className="slogan">“Choose Your Path, Master Your Future.”</p>
// //       </header>

// //       <main>
// //         <form onSubmit={handleSubmit} className="form">
// //           <label>
// //             Select Domain:
// //             <select value={domain} onChange={(e) => setDomain(e.target.value)}>
// //               <option value="">-- Choose a Domain --</option>
// //               {Object.keys(courseData).map((domainKey) => (
// //                 <option key={domainKey} value={domainKey}>
// //                   {domainKey}
// //                 </option>
// //               ))}
// //             </select>
// //           </label>

// //           <label>
// //             Select Level:
// //             <select value={level} onChange={(e) => setLevel(e.target.value)}>
// //               <option value="">-- Choose Level --</option>
// //               <option value="Beginner">Beginner</option>
// //               <option value="Intermediate">Intermediate</option>
// //               <option value="Advanced">Advanced</option>
// //             </select>
// //           </label>

// //           <button type="submit">Get Recommendations</button>
// //         </form>

// //         {recommendedCourses.length > 0 && (
// //           <section className="recommendations">
// //             <h2>{level} Courses in {domain}</h2>
// //             <div className="courses-grid">
// //               {recommendedCourses.map((course, i) => (
// //                 <div className="course-card" key={i}>
// //                   <h3>{course.title}</h3>
// //                   <p>{course.desc}</p>
// //                 </div>
// //               ))}
// //             </div>
// //           </section>
// //         )}
// //       </main>

// //       <footer>
// //         <p>© 2025 PERSONALIZED LEARNING RECOMMENDATION SYSTEM | Built by Priyanka & Nupur</p>
// //       </footer>
// //     </div>
// //   );
// // }

// // export default App;


// // additions


// // src/components/Courses.js
// // import React, { useState } from "react";
// // import { motion } from "framer-motion";
// // import "../App.css"; // keep this if your CSS is in src/App.css

// // // ---------- course data (kept from your original file) ----------
// // const courseData = {
// //   Frontend: {
// //     Beginner: [
// //       { title: "HTML & CSS Basics", desc: "Start with the foundation of web pages." },
// //       { title: "JavaScript Essentials", desc: "Learn how to make your pages interactive." },
// //       { title: "Version Control with Git", desc: "Manage your code effectively." },
// //     ],
// //     Intermediate: [
// //       { title: "React Basics", desc: "Build components and dynamic interfaces." },
// //       { title: "Responsive Design", desc: "Make your sites look great on any screen." },
// //       { title: "State Management", desc: "Handle complex app state with ease." },
// //     ],
// //     Advanced: [
// //       { title: "Advanced React Patterns", desc: "Hooks, context, and performance tuning." },
// //       { title: "TypeScript in Frontend", desc: "Add type safety to your JS code." },
// //       { title: "Frontend Testing", desc: "Ensure your UI works perfectly." },
// //     ],
// //   },

// //   Backend: {
// //     Beginner: [
// //       { title: "Node.js Intro", desc: "Learn server-side JavaScript." },
// //       { title: "Basic APIs with Express", desc: "Build your first API with routing." },
// //       { title: "Intro to REST Architecture", desc: "Understand how web APIs communicate." },
// //     ],
// //     Intermediate: [
// //       { title: "Working with Databases", desc: "Learn MongoDB & PostgreSQL." },
// //       { title: "Authentication with JWT", desc: "Secure your backend." },
// //       { title: "Error Handling & Middleware", desc: "Improve app reliability and structure." },
// //     ],
// //     Advanced: [
// //       { title: "Scalable Microservices", desc: "Build distributed systems." },
// //       { title: "GraphQL APIs", desc: "Advanced API building techniques." },
// //       { title: "Caching with Redis", desc: "Optimize performance with caching." },
// //     ],
// //   },

// //   "Full Stack": {
// //     Beginner: [
// //       { title: "Full Stack Intro", desc: "What is frontend and backend?" },
// //       { title: "MERN Stack Basics", desc: "MongoDB, Express, React, Node.js overview." },
// //       { title: "Version Control with GitHub", desc: "Collaborate effectively on projects." },
// //     ],
// //     Intermediate: [
// //       { title: "Connecting Frontend to Backend", desc: "APIs and Axios." },
// //       { title: "CRUD Apps", desc: "Build full-stack apps with database integration." },
// //       { title: "Authentication & Routing", desc: "Manage users and protected routes." },
// //     ],
// //     Advanced: [
// //       { title: "Full Stack Deployment", desc: "Deploy apps on cloud platforms." },
// //       { title: "Advanced DevOps", desc: "Docker, CI/CD, and server management." },
// //       { title: "Scaling Applications", desc: "Handle high traffic and performance issues." },
// //     ],
// //   },

// //   Database: {
// //     Beginner: [
// //       { title: "Introduction to Databases", desc: "Learn what databases are and how they work." },
// //       { title: "Basic SQL Queries", desc: "Fetch data using SELECT, WHERE, and JOINs." },
// //       { title: "Normalization", desc: "Organize data efficiently in relational DBs." },
// //     ],
// //     Intermediate: [
// //       { title: "Advanced SQL & Indexing", desc: "Optimize queries with indexing and relationships." },
// //       { title: "MongoDB for Developers", desc: "Work with NoSQL databases effectively." },
// //       { title: "Database Triggers & Views", desc: "Create dynamic and automated DB operations." },
// //     ],
// //     Advanced: [
// //       { title: "Database Design & Modeling", desc: "Design schemas for scalable systems." },
// //       { title: "Database Security", desc: "Keep your data protected and backed up." },
// //       { title: "Sharding & Replication", desc: "Handle large-scale data efficiently." },
// //     ],
// //   },

// //   Java: {
// //     Beginner: [
// //       { title: "Java Basics", desc: "Learn syntax, variables, and data types." },
// //       { title: "OOP in Java", desc: "Understand classes, objects, and inheritance." },
// //       { title: "Java Input & Output", desc: "Read and write data effectively." },
// //     ],
// //     Intermediate: [
// //       { title: "Java Collections", desc: "Use lists, maps, and sets efficiently." },
// //       { title: "Exception Handling", desc: "Handle program errors effectively." },
// //       { title: "File Handling", desc: "Work with file streams and serialization." },
// //     ],
// //     Advanced: [
// //       { title: "Spring Boot", desc: "Build enterprise-grade REST APIs." },
// //       { title: "Multithreading & Concurrency", desc: "Write fast, scalable apps." },
// //       { title: "Design Patterns in Java", desc: "Learn reusable software solutions." },
// //     ],
// //   },

// //   React: {
// //     Beginner: [
// //       { title: "React Introduction", desc: "Understand components and JSX." },
// //       { title: "React State & Props", desc: "Pass data and manage app state." },
// //       { title: "Event Handling", desc: "Handle user actions and inputs." },
// //     ],
// //     Intermediate: [
// //       { title: "React Router", desc: "Add routing and navigation to your app." },
// //       { title: "Hooks & Context", desc: "Manage complex state and global data." },
// //       { title: "API Integration", desc: "Fetch and display dynamic data." },
// //     ],
// //     Advanced: [
// //       { title: "Performance Optimization", desc: "Speed up your React apps." },
// //       { title: "Testing React Apps", desc: "Use Jest and React Testing Library." },
// //       { title: "Server-Side Rendering", desc: "Improve SEO and initial load time." },
// //     ],
// //   },

// //   "Operating System": {
// //     Beginner: [
// //       { title: "OS Basics", desc: "What is an OS? Learn its functions and types." },
// //       { title: "File Management", desc: "Learn how files are stored and managed." },
// //       { title: "User Interfaces & Shell", desc: "Introduction to command-line interfaces." },
// //     ],
// //     Intermediate: [
// //       { title: "Process & Memory Management", desc: "Understand how OS manages tasks." },
// //       { title: "Shell Scripting", desc: "Automate tasks on Linux systems." },
// //       { title: "Scheduling Algorithms", desc: "Learn how tasks are prioritized." },
// //     ],
// //     Advanced: [
// //       { title: "OS Internals", desc: "Dig into kernel, processes, threads." },
// //       { title: "Virtual Memory & Paging", desc: "Learn advanced memory management concepts." },
// //       { title: "Device Drivers", desc: "Understand hardware-software communication." },
// //     ],
// //   },

// //   "Data Science": {
// //     Beginner: [
// //       { title: "Python Basics for DS", desc: "Start with Python syntax and logic." },
// //       { title: "Math for Data Science", desc: "Linear algebra, probability, statistics." },
// //       { title: "Intro to Data Visualization", desc: "Learn charts and graphs with Matplotlib." },
// //     ],
// //     Intermediate: [
// //       { title: "Machine Learning Models", desc: "Train supervised models." },
// //       { title: "Data Wrangling", desc: "Transform and clean large datasets." },
// //       { title: "Feature Engineering", desc: "Prepare better data for ML models." },
// //     ],
// //     Advanced: [
// //       { title: "Deep Learning with TensorFlow", desc: "Neural networks and beyond." },
// //       { title: "Model Deployment", desc: "Deploy ML models to production." },
// //       { title: "Natural Language Processing", desc: "Analyze and build language models." },
// //     ],
// //   },
// // };

// // // ---------- motion variants ----------
// // const pageVariants = {
// //   initial: { opacity: 0, y: 30 },
// //   animate: { opacity: 1, y: 0 },
// //   exit: { opacity: 0, y: -20 },
// // };

// // const listVariants = {
// //   hidden: { opacity: 0 },
// //   visible: {
// //     opacity: 1,
// //     transition: {
// //       staggerChildren: 0.08,
// //       when: "beforeChildren",
// //     },
// //   },
// // };

// // const itemVariants = {
// //   hidden: { opacity: 0, y: 12 },
// //   visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
// // };

// // // ---------- component ----------
// // function Courses() {
// //   const [domain, setDomain] = useState("");
// //   const [level, setLevel] = useState("");
// //   const [recommendedCourses, setRecommendedCourses] = useState([]);

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!domain || !level) {
// //       alert("⚠️ Please select both domain and level!");
// //       return;
// //     }
// //     setRecommendedCourses(courseData[domain][level] || []);
// //   };

// //   return (
// //     <motion.div
// //       className="page-content"
// //       initial="initial"
// //       animate="animate"
// //       exit="exit"
// //       variants={pageVariants}
// //       transition={{ duration: 0.45, ease: "easeOut" }}
// //     >
// //       <div className="App">
// //         <header>
// //           <h1 className="project-title">🎓 PERSONALIZED LEARNING PATH RECOMMENDATION SYSTEM</h1>
// //           <p className="slogan">“Choose Your Path, Master Your Future.”</p>
// //         </header>

// //         <main>
// //           <form onSubmit={handleSubmit} className="form">
// //             <label>
// //               Select Domain:
// //               <select value={domain} onChange={(e) => setDomain(e.target.value)}>
// //                 <option value="">-- Choose a Domain --</option>
// //                 {Object.keys(courseData).map((domainKey) => (
// //                   <option key={domainKey} value={domainKey}>
// //                     {domainKey}
// //                   </option>
// //                 ))}
// //               </select>
// //             </label>

// //             <label>
// //               Select Level:
// //               <select value={level} onChange={(e) => setLevel(e.target.value)}>
// //                 <option value="">-- Choose Level --</option>
// //                 <option value="Beginner">Beginner</option>
// //                 <option value="Intermediate">Intermediate</option>
// //                 <option value="Advanced">Advanced</option>
// //               </select>
// //             </label>

// //             <motion.button
// //               type="submit"
// //               whileHover={{ scale: 1.03 }}
// //               whileTap={{ scale: 0.97 }}
// //               className="get-recs-btn"
// //             >
// //               Get Recommendations
// //             </motion.button>
// //           </form>

// //           {recommendedCourses.length > 0 && (
// //             <section className="recommendations">
// //               <h2>
// //                 {level} Courses in {domain}
// //               </h2>

// //               {/* staggered list container */}
// //               <motion.div
// //                 className="courses-grid"
// //                 variants={listVariants}
// //                 initial="hidden"
// //                 animate="visible"
// //               >
// //                 {recommendedCourses.map((course, i) => (
// //                   <motion.div
// //                     className="course-card"
// //                     key={i}
// //                     variants={itemVariants}
// //                     whileHover={{ translateY: -6, boxShadow: "0 10px 28px rgba(140,98,57,0.15)" }}
// //                   >
// //                     <h3>{course.title}</h3>
// //                     <p>{course.desc}</p>
// //                   </motion.div>
// //                 ))}
// //               </motion.div>
// //             </section>
// //           )}
// //         </main>

// //         <footer>
// //           <p>© 2025 PERSONALIZED LEARNING RECOMMENDATION SYSTEM | Built by Priyanka & Nupur</p>
// //         </footer>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // export default Courses;

// // /real connection


// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import "../App.css";

// const pageVariants = {
//   initial: { opacity: 0, y: 30 },
//   animate: { opacity: 1, y: 0 },
//   exit: { opacity: 0, y: -20 },
// };

// const listVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.08,
//       when: "beforeChildren",
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 12 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
// };

// function Courses() {
//   const [domain, setDomain] = useState("");
//   const [level, setLevel] = useState("");
//   const [recommendedCourses, setRecommendedCourses] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // --- new fetch from Flask backend ---
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!domain || !level) {
//       alert("⚠️ Please select both domain and level!");
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch("http://127.0.0.1:5000/api/recommend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ domain, level }),
//       });

//       const data = await response.json();
//       setRecommendedCourses(data.courses || []);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       alert("Something went wrong fetching data from backend.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       className="page-content"
//       initial="initial"
//       animate="animate"
//       exit="exit"
//       variants={pageVariants}
//       transition={{ duration: 0.45, ease: "easeOut" }}
//     >
//       <div className="App">
//         <header>
//           <h1 className="project-title">🎓 Personalized Learning Path Recommendation System</h1>
//           <p className="slogan">“Choose Your Path, Master Your Future.”</p>
//         </header>

//         <main>
//           <form onSubmit={handleSubmit} className="form">
//             <label>
//               Select Domain:
//               <select value={domain} onChange={(e) => setDomain(e.target.value)}>
//                 <option value="">-- Choose a Domain --</option>
//                 <option value="Frontend">Frontend</option>
//                 <option value="Backend">Backend</option>
//                 <option value="Full Stack">Full Stack</option>
//                 <option value="Database">Database</option>
//                 <option value="Java">Java</option>
//                 <option value="React">React</option>
//                 <option value="Operating System">Operating System</option>
//                 <option value="Data Science">Data Science</option>
//               </select>
//             </label>

//             <label>
//               Select Level:
//               <select value={level} onChange={(e) => setLevel(e.target.value)}>
//                 <option value="">-- Choose Level --</option>
//                 <option value="Beginner">Beginner</option>
//                 <option value="Intermediate">Intermediate</option>
//                 <option value="Advanced">Advanced</option>
//               </select>
//             </label>

//             <motion.button
//               type="submit"
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               className="get-recs-btn"
//             >
//               {loading ? "Loading..." : "Get Recommendations"}
//             </motion.button>
//           </form>

//           {recommendedCourses.length > 0 && (
//             <section className="recommendations">
//               <h2>
//                 {level} Courses in {domain}
//               </h2>

//               <motion.div
//                 className="courses-grid"
//                 variants={listVariants}
//                 initial="hidden"
//                 animate="visible"
//               >
//                 {recommendedCourses.map((course, i) => (
//                   <motion.div
//                     className="course-card"
//                     key={i}
//                     variants={itemVariants}
//                     whileHover={{ translateY: -6, boxShadow: "0 10px 28px rgba(140,98,57,0.15)" }}
//                   >
//                     <h3>{course.title}</h3>
//                     <p>{course.desc}</p>
//                     <a
//                       href={course.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="course-link"
//                     >
//                       🔗 Visit Course
//                     </a>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </section>
//           )}
//         </main>

//         <footer>
//           <p>© 2025 Personalized Learning Recommendation System | Built by Priyanka & Nupur</p>
//         </footer>
//       </div>
//     </motion.div>
//   );
// }
// export default Courses;





// // src/components/Courses.js
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import "../App.css";

// function Courses() {
//   const [domain, setDomain] = useState("");
//   const [level, setLevel] = useState("");
//   const [courses, setCourses] = useState([]);
//   const [page, setPage] = useState(1);
//   const [perPage] = useState(12);
//   const [total, setTotal] = useState(0);
//   const [q, setQ] = useState("");

//   const fetchCourses = async (p = 1) => {
//     const body = { domain, level, q, page: p, per_page: perPage };
//     try {
//       const res = await fetch("http://127.0.0.1:5000/api/recommend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });
//       const data = await res.json();
//       setCourses(data.courses || []);
//       setTotal(data.total || 0);
//       setPage(data.page || p);
//     } catch (err) {
//       console.error("Fetch error", err);
//       alert("Cannot reach backend");
//     }
//   };

//   useEffect(() => {
//     // initial load
//     fetchCourses(1);
//     // eslint-disable-next-line
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     fetchCourses(1);
//   };

//   const totalPages = Math.ceil(total / perPage);

//   return (
//     <div className="page-content">
//       <div className="App">
//         <header>
//           <h1 className="project-title">🎓 Personalized Learning Path Recommendation System</h1>
//           <p className="slogan">Choose Your Path — get top courses.</p>
//         </header>

//         <main>
//           <form onSubmit={handleSubmit} className="form">
//             <label>
//               Search:
//               <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="search title/desc/platform" />
//             </label>

//             <label>
//               Domain:
//               <select value={domain} onChange={(e) => setDomain(e.target.value)}>
//                 <option value="">All domains</option>
//                 <option>Frontend</option>
//                 <option>Backend</option>
//                 <option>Full Stack</option>
//                 <option>Data Science</option>
//                 <option>Cloud Computing</option>
//                 <option>Cybersecurity</option>
//                 <option>DevOps</option>
//                 <option>UI/UX Design</option>
//                 <option>MBA Skill Development</option>
//                 <option>Programming Fundamentals</option>
//                 <option>Database</option>
//                 <option>Java</option>
//                 <option>Python</option>
//                 <option>IT Support</option>
                
//               </select>
//             </label>

//             <label>
//               Level:
//               <select value={level} onChange={(e) => setLevel(e.target.value)}>
//                 <option value="">All levels</option>
//                 <option>Beginner</option>
//                 <option>Intermediate</option>
//                 <option>Advanced</option>
//               </select>
//             </label>

//             <motion.button type="submit" whileHover={{ scale: 1.02 }}>
//               Search
//             </motion.button>
//           </form>

//           <section className="recommendations">
//             <h2>Results ({total})</h2>
//             <div className="courses-grid">
//               {courses.map((c, i) => (
//                 <motion.div className="course-card" key={i} whileHover={{ y: -6 }}>
//                   <h3>{c.title}</h3>
//                   <p>{c.desc}</p>
//                   <p style={{ fontSize: "0.9rem", color: "#6b5133" }}>
//                     <strong>{c.platform}</strong> — {c.domain} / {c.level}
//                   </p>
//                   <div style={{ marginTop: 10 }}>
//                     <a href={c.url} target="_blank" rel="noreferrer" className="link-btn">
//                       Open Course
//                     </a>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             <div className="pagination">
//               <button onClick={() => fetchCourses(page - 1)} disabled={page <= 1}>
//                 Prev
//               </button>
//               <span>{page} / {totalPages || 1}</span>
//               <button onClick={() => fetchCourses(page + 1)} disabled={page >= totalPages}>
//                 Next
//               </button>
//             </div>
//           </section>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default Courses;

// src/components/Courses.js
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import "../App.css";

// function Courses() {
//   const [domain, setDomain] = useState("");
//   const [level, setLevel] = useState("");
//   const [courses, setCourses] = useState([]);
//   const [domains, setDomains] = useState([]);
//   const [page, setPage] = useState(1);
//   const [perPage] = useState(12);
//   const [total, setTotal] = useState(0);

//   // Fetch available domains from backend  
//   useEffect(() => {
//     fetch("http://127.0.0.1:5000/api/domains")
//       .then((res) => res.json())
//       .then((data) => setDomains(data.domains || []));
//   }, []);

//   const fetchCourses = async (p = 1) => {
//     const body = { domain, level, page: p, per_page: perPage };

//     try {
//       const res = await fetch("http://127.0.0.1:5000/api/recommend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });

//       const data = await res.json();
//       setCourses(data.courses || []);
//       setTotal(data.total || 0);
//       setPage(data.page || p);
//     } catch (err) {
//       alert("⚠ Backend not reachable");
//     }
//   };

//   useEffect(() => {
//     fetchCourses(1);
//   }, []);

//   const handleFilter = (e) => {
//     e.preventDefault();
//     fetchCourses(1);
//   };

//   const totalPages = Math.ceil(total / perPage);

//   return (
//     <div className="page-content" style={{ background: "#f4eee3", minHeight: "100vh" }}>
//       <div className="App">
//         <header style={{ padding: "20px 0" }}>
//           <h1 className="project-title" style={{ fontSize: "32px", fontWeight: "bold", color: "#4b3b2a" }}>
//             🎓 Personalized Learning Path
//           </h1>
//           <p className="slogan" style={{ color: "#6e5b48" }}>
//             Choose your field — find the best courses.
//           </p>
//         </header>

//         {/* FILTER SECTION - CLEAN & CENTERED */}
//         <form
//           onSubmit={handleFilter}
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             gap: "20px",
//             padding: "20px",
//             flexWrap: "wrap",
//             background: "#fff6ea",
//             borderRadius: "14px",
//             width: "85%",
//             margin: "0 auto",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
//           }}
//         >
//           {/* Domain dropdown */}
//           <div>
//             <label className="drop-label">Domain</label>
//             <select
//               value={domain}
//               onChange={(e) => setDomain(e.target.value)}
//               className="dropdown"
//             >
//               <option value="">All domains</option>
//               {domains.map((d, i) => (
//                 <option key={i}>{d}</option>
//               ))}
//             </select>
//           </div>

//           {/* Level dropdown */}
//           <div>
//             <label className="drop-label">Level</label>
//             <select
//               value={level}
//               onChange={(e) => setLevel(e.target.value)}
//               className="dropdown"
//             >
//               <option value="">All levels</option>
//               <option>Beginner</option>
//               <option>Intermediate</option>
//               <option>Advanced</option>
//             </select>
//           </div>

//           <motion.button
//             type="submit"
//             whileHover={{ scale: 1.05 }}
//             style={{
//               padding: "10px 20px",
//               background: "#b08a5b",
//               border: "none",
//               borderRadius: "10px",
//               color: "white",
//               fontWeight: "bold",
//               cursor: "pointer",
//             }}
//           >
//             Apply
//           </motion.button>
//         </form>

//         {/* COURSES SECTION */}
//         <section className="recommendations" style={{ padding: "30px" }}>
//           <h2 style={{ color: "#4b3b2a", marginBottom: "10px" }}>
//             Results ({total})
//           </h2>

//           <div
//             className="courses-grid"
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
//               gap: "20px",
//               padding: "10px",
//             }}
//           >
//             {courses.map((c, i) => (
//               <motion.div
//                 className="course-card"
//                 key={i}
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 style={{
//                   background: "#fff6ea",
//                   padding: "20px",
//                   borderRadius: "14px",
//                   boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
//                 }}
//               >
//                 <h3 style={{ color: "#4b3b2a" }}>{c.title}</h3>
//                 <p style={{ fontSize: "0.9rem", color: "#6b5133" }}>{c.desc}</p>

//                 <p style={{ fontSize: "0.8rem", marginTop: 8 }}>
//                   <strong>{c.platform}</strong> — {c.domain} ({c.level})
//                 </p>

//                 <a
//                   href={c.url}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="link-btn"
//                   style={{
//                     marginTop: "10px",
//                     display: "inline-block",
//                     padding: "8px 12px",
//                     background: "#b08a5b",
//                     color: "white",
//                     borderRadius: "8px",
//                     textDecoration: "none",
//                   }}
//                 >
//                   Open Course
//                 </a>
//               </motion.div>
//             ))}
//           </div>

//           {/* Pagination */}
//           <div style={{ marginTop: "20px" }}>
//             <button
//               onClick={() => fetchCourses(page - 1)}
//               disabled={page <= 1}
//               className="pagination-btn"
//             >
//               Prev
//             </button>

//             <span style={{ margin: "0 10px" }}>
//               {page} / {totalPages || 1}
//             </span>

//             <button
//               onClick={() => fetchCourses(page + 1)}
//               disabled={page >= totalPages}
//               className="pagination-btn"
//             >
//               Next
//             </button>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }

// export default Courses;

// src/components/Courses.js
// // src/components/Courses.js
import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import "../App.css";

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.08, when: "beforeChildren" } 
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function Courses() {
  const [domain, setDomain] = useState("");
  const [level, setLevel] = useState("");
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!domain || !level) {
      alert("⚠ Please select both domain and level!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, level }),
      });

      const data = await response.json();
      setRecommendedCourses(data.courses || []);
    } catch (err) {
      console.error("Error fetching courses:", err);
      alert("⚠ Failed to fetch courses from backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        className="page-content courses-page"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="App">
          <header>
            <h1 className="project-title">
              🎓 Personalized Learning Path Recommendation System
            </h1>
            <p className="slogan">“Choose Your Path, Master Your Future.”</p>
          </header>

          <main>
            <form onSubmit={handleSubmit} className="form">
              <label>
                Select Domain:
                <select value={domain} onChange={(e) => setDomain(e.target.value)}>
                  <option value="">-- Choose a Domain --</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Frontend Web Dev">Frontend Web Dev</option>
                  <option value="Backend / Server">Backend / Server</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="Database">Database</option>
                  <option value="Java / OOP">Java / OOP</option>
                  <option value="Machine Learning / AI">Machine Learning / AI</option>
                  <option value="AI / ML">AI / ML</option>
                  <option value="DevOps / Cloud">DevOps / Cloud</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="Web Design / UI-UX">Web Design / UI-UX</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="Programming Fundamentals">Programming Fundamentals</option>
                  <option value="MBA / Management">MBA / Management</option>
                </select>
              </label>

              <label>
                Select Level:
                <select value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="">-- Choose Level --</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </label>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="get-recs-btn"
              >
                {loading ? "Loading..." : "Get Recommendations"}
              </motion.button>
            </form>

            {recommendedCourses.length > 0 && (
              <section className="recommendations">
                <h2>
                  {level} Courses in {domain}
                </h2>

                <motion.div
                  className="courses-grid"
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {recommendedCourses.map((course, i) => (
                    <motion.div
                      className="course-card"
                      key={i}
                      variants={itemVariants}
                      whileHover={{
                        translateY: -6,
                        boxShadow: "0 10px 28px rgba(140,98,57,0.15)",
                      }}
                    >
                      <h3>{course.title}</h3>
                      <p>{course.desc}</p>
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="course-link"
                      >
                        🔗 Visit Course
                      </a>
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            )}
          </main>

          <footer>
            <p>
              © 2025 Personalized Learning Path Recommendation System | Built by Priyanka & Nupur
            </p>
          </footer>
        </div>
      </motion.div>
    </>
  );
}

export default Courses;
