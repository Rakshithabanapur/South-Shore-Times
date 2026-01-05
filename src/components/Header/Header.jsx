// import "./Header.css";

// import logo from "../../images/HeaderImages/logo.png";
// import searchLogo from "../../images/HeaderImages/searchLogo.svg";
// import moon from "../../images/HeaderImages/moon.svg";
// import hamburger from "../../images/HeaderImages/hamburger.svg";
// import insta from "../../images/HeaderImages/insta.jpg";
// import linkdin from "../../images/HeaderImages/linkdin.jpg";
// import facebook from "../../images/HeaderImages/facebook.jpg";

// function Header() {
//   return (
//     <header className="site-header">
//       <div className="top-bar">
//         <div className="top-bar-inner">
//           <img src={logo} alt="South Shore Times" className="logo" />
//         </div>
//           <div className="social-icons">
//             <img src={facebook} alt="facebook icon"/>
//             <img src={insta} alt="insta icon"/>
//             <img src={linkdin} alt="linkdin icon"/>
//           </div>
//       </div>
    
//       <nav className="nav-bar">
//         <div className="nav-inner">
         
//           <ul className="nav-links">
//             <li>TOWNS</li>
//             <li>LIFESTYLE</li>
//             <li>BUSINESS</li>
//             <li>PEOPLE</li>
//             <li>OPINION</li>
//             <li>SPORTS</li>
//             <li>EVENTS</li>
//             <li>DIRECTORY</li>
//             <li>SUBMIT A STORY</li>
//           </ul>

//           <div className="nav-icons">
//             <img src={searchLogo} alt="Search icon"/>
//             <img src={hamburger} alt="hamburger menu"/>
//             <img src={moon} alt="dark and light theme"/>
//           </div>
//           </div>
      
//       </nav>
//     </header>
//   );
// }

// export default Header;


import "./Header.css";

import logo from "../../images/HeaderImages/logo.png";
import searchLogo from "../../images/HeaderImages/searchLogo.svg";
import moon from "../../images/HeaderImages/moon.svg";
import hamburger from "../../images/HeaderImages/hamburger.svg";
import insta from "../../images/HeaderImages/insta.jpg";
import linkdin from "../../images/HeaderImages/linkdin.jpg";
import facebook from "../../images/HeaderImages/facebook.jpg";

function Header() {
  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="top-bar-inner">
          <img src={logo} alt="South Shore Times" className="logo" />
        </div>

        <div className="social-icons">
          <img src={facebook} alt="Facebook" />
          <img src={insta} alt="Instagram" />
          <img src={linkdin} alt="LinkedIn" />
        </div>
      </div>

      <nav className="nav-bar">
        <div className="nav-inner">
          <ul className="nav-links">
            <li>TOWNS</li>
            <li>LIFESTYLE</li>
            <li>BUSINESS</li>
            <li>PEOPLE</li>
            <li>OPINION</li>
            <li>SPORTS</li>
            <li>EVENTS</li>
            <li>DIRECTORY</li>
            <li>SUBMIT A STORY</li>
          </ul>

          <div className="nav-icons">
            <img src={searchLogo} alt="Search" />
            <img src={hamburger} alt="Menu" className="hamburger-icon" />
            <img src={moon} alt="Theme toggle" />
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
