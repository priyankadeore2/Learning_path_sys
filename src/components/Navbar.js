// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "../App.css";

// function Navbar() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // You can later add actual auth logic here
//     alert("You have logged out successfully!");
//     navigate("/");
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-title">🎓 Learning Path</div>

//       <div className="nav-links">
//         <Link to="/" className="nav-item">Home</Link>
//         <Link to="/about" className="nav-item">About</Link>
//         <Link to="/courses" className="nav-item">Courses</Link>
//         <button className="logout-btn" onClick={handleLogout}>Logout</button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../App.css";

// function Navbar({ hideLinks }) {
//   const navigate = useNavigate();

//   return (
//     <nav className="navbar">
//       <div className="nav-title">🎓 Learning Path</div>

//       {!hideLinks && (
//         <div className="nav-links">
//           <button className="nav-item" onClick={() => navigate("/")}>
//             Home
//           </button>
//           <button className="nav-item" onClick={() => navigate("/about")}>
//             About
//           </button>
//           <button className="nav-item" onClick={() => navigate("/courses")}>
//             Courses
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// }

// export default Navbar;
// import React from "react";
// import "../App.css";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="nav-title">🎓 Learning Path</div>
//     </nav>
//   );
// }

// export default Navbar;
import React from "react";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-title">🎓 Learning Path</div>
    </nav>
  );
}

export default Navbar;
