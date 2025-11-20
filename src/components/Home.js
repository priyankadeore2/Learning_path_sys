// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";
// import { motion } from "framer-motion";

// const pageVariants = {
//   initial: { opacity: 0, y: 40 },
//   in: { opacity: 1, y: 0 },
//   out: { opacity: 0, y: -20 },
// };

// const pageTransition = { duration: 0.8, ease: "easeOut" };

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <>
//       {/* Navbar with hidden links */}
//       <Navbar hideLinks />

//       <motion.div
//         className="home-container"
//         initial="initial"
//         animate="in"
//         exit="out"
//         variants={pageVariants}
//         transition={pageTransition}
//       >
//         <div className="home-box">
//           <motion.h1
//             className="main-title"
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             🎓 Personalized Learning Path Recommendation System
//           </motion.h1>

//           <motion.p
//             className="main-subtitle"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 0.8 }}
//           >
//             “Choose Your Path, Master Your Future.”
//           </motion.p>

//           <div className="home-buttons">
//             <motion.button
//               className="home-btn"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/auth")}
//             >
//               🚀 Get Started
//             </motion.button>

//             <motion.button
//               className="about-btn"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/about")}
//             >
//               ℹ️ About Us
//             </motion.button>
//           </div>
//         </div>
//       </motion.div>
//     </>
//   );
// }

// export default Home;
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import Navbar from "./Navbar";

// const pageVariants = {
//   initial: { opacity: 0, y: 40 },
//   in: { opacity: 1, y: 0 },
//   out: { opacity: 0, y: -20 },
// };

// const pageTransition = { duration: 0.8, ease: "easeOut" };

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <>
//       <Navbar />
//       <motion.div
//         className="home-container"
//         initial="initial"
//         animate="in"
//         exit="out"
//         variants={pageVariants}
//         transition={pageTransition}
//       >
//         <div className="home-box">
//           <motion.h1
//             className="main-title"
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             🎓 Personalized Learning Path Recommendation System
//           </motion.h1>

//           <motion.p
//             className="main-subtitle"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 0.8 }}
//           >
//             “Choose Your Path, Master Your Future.”
//           </motion.p>

//           <div className="home-buttons">
//             <motion.button
//               className="home-btn"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/courses")}
//             >
//               🚀 View Courses
//             </motion.button>
//           </div>
//         </div>
//       </motion.div>
//     </>
//   );
// }

// export default Home;



import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

const pageVariants = {
  initial: { opacity: 0, y: 40 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = { duration: 0.8, ease: "easeOut" };

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <motion.div
        className="home-container"
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <div className="home-box">
          <motion.h1
            className="main-title"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            🎓 Personalized Learning Path Recommendation System
          </motion.h1>

          <motion.p
            className="main-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            “Choose Your Path, Master Your Future.”
          </motion.p>

          <div className="home-buttons">
            <motion.button
              className="home-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/courses")}
            >
              🚀 Get Started
            </motion.button>

            <motion.button
              className="about-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/about")}
            >
              ℹ️ About Us
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

export default Home;
