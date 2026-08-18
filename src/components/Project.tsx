import React from "react";

import autoIdent from "../assets/images/autoident.png";
import videoIdent from "../assets/images/videoident.png";
import tavie from "../assets/images/tavie.png";
import btl from "../assets/images/btl.png";

import "../assets/styles/Project.scss";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Featured Projects</h1>

      <div className="projects-grid">
        {/* IDnow AutoIdent */}
        <div className="project">
          <a
            href="https://apps.apple.com/us/app/idnow-autoident/id1437143249"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={autoIdent}
              className="zoom"
              alt="IDnow AutoIdent"
              width="100%"
            />
          </a>

          <a
            href="https://apps.apple.com/us/app/idnow-autoident/id1437143249"
            target="_blank"
            rel="noreferrer"
          >
            <h2>IDnow AutoIdent</h2>
          </a>

          <h4>IDnow GmbH</h4>

          <p>
            Contributed to the development of IDnow&apos;s production-grade iOS
            identity verification solution, including document capture, OCR,
            biometric verification, liveness detection, NFC/eID workflows, and
            secure SDK integrations for enterprise customers.
          </p>
        </div>

        {/* IDnow VideoIdent */}
        <div className="project">
          <a
            href="https://apps.apple.com/us/app/idnow-online-ident/id918081242"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={videoIdent}
              className="zoom"
              alt="IDnow VideoIdent"
              width="100%"
            />
          </a>

          <a
            href="https://apps.apple.com/us/app/idnow-online-ident/id918081242"
            target="_blank"
            rel="noreferrer"
          >
            <h2>IDnow VideoIdent</h2>
          </a>

          <h4>IDnow GmbH</h4>

          <p>
            Contributed to the development of IDnow&apos;s iOS video identity
            verification solution, supporting secure remote identification
            through real-time video sessions. Worked on native iOS features,
            camera and video workflows, identity verification flows, SDK
            integration, performance, and production reliability.
          </p>
        </div>

        {/* TAVIE */}
        <div className="project">
          <a
            href="https://clinikly.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={tavie}
              className="zoom"
              alt="TAVIE Treatment Adherence App"
              width="100%"
            />
          </a>

          <a
            href="https://clinikly.com/"
            target="_blank"
            rel="noreferrer"
          >
            <h2>TAVIE</h2>
          </a>

          <h4>360 Medlink</h4>

          <p>
            Contributed to the development of TAVIE, a digital treatment
            adherence and patient-support application designed to help patients
            better understand and follow their treatment plans. The platform
            combines interactive coaching, educational content, personalized
            guidance, and patient engagement experiences.
          </p>
        </div>

        {/* BTL M-Banking */}
        <div className="project">
          <a
            href="https://apps.apple.com/us/app/btl-m-banking/id1331025410"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={btl}
              className="zoom"
              alt="BTL M-Banking"
              width="100%"
            />
          </a>

          <a
            href="https://apps.apple.com/us/app/btl-m-banking/id1331025410"
            target="_blank"
            rel="noreferrer"
          >
            <h2>BTL M-Banking</h2>
          </a>

          <h4>Pixels Trade</h4>

          <p>
            Developed a native iOS mobile banking application for Banque Tuniso
            Libyenne. The application provides secure access to banking
            services, including authentication, account information,
            transactions, exchange rates, branch and ATM locations, credit
            simulation, and other everyday banking features.
          </p>
        </div>

        {/* Serious Game */}
        <div className="project">
          <h2>Serious Game – Diabetes Management</h2>

          <h4>Pixels Trade</h4>

          <p>
            Developed a gamified healthcare application designed to support
            diabetes management and improve patient engagement. Built
            interactive experiences using Swift and SceneKit, with a focus on
            usability, motivation, education, and an engaging mobile
            experience.
          </p>
        </div>

        {/* My Pharmacy */}
        <div className="project">
          <h2>My Pharmacy</h2>

          <h4>Pixels Trade</h4>

          <p>
            Developed an augmented-reality iOS application for pharmacy
            decoration and visualization. Used ARKit to allow users to preview
            pharmacy layouts, furniture, and design elements directly within
            their physical environment.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Project;
