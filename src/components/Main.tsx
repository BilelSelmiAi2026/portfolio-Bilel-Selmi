import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import profileImage from "../assets/images/profile.jpg";


function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={profileImage} alt="Bilel Selmi" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/BilelSelmiAi2026" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://linkedin.com/in/bilel-aiselmi" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Bilel Selmi</h1>
          <p>Senior iOS Engineer | AI Engineer</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
