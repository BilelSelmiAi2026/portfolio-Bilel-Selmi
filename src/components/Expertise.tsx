import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faApple,
  faDocker,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const labelsFirst = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "Objective-C",
  "Combine",
  "AVFoundation",
  "Core ML",
  "NFC",
  "XCTest",
  "REST APIs",
  "MVVM",
  "Clean Architecture",
];

const labelsSecond = [
  "Git",
  "GitHub Actions",
  "Docker",
  "AWS",
  "Azure",
  "Linux",
  "Snowflake",
  "Pandas",
  "Selenium",
];

const labelsThird = [
  "Python",
  "OpenAI",
  "LangChain",
  "LangGraph",
  "Qdrant",
  "RAG",
  "Embeddings",
  "Hybrid Search",
  "Reranking",
  "PydanticAI",
  "LlamaIndex",
  "Hugging Face",
];

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>

        <div className="skills-grid">
          {/* Senior iOS Developer */}
          <div className="skill">
            <FontAwesomeIcon icon={faApple} size="3x" />

            <h3>Senior iOS Developer</h3>

            <p>
              Senior iOS Developer with 10+ years of experience building
              production-grade mobile applications and SDKs. Specialized in
              Swift, SwiftUI, UIKit, scalable iOS architecture, camera and
              computer-vision features, NFC, identity verification, and
              on-device machine learning.
            </p>

            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>

              {labelsFirst.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          {/* DevOps & Automation */}
          <div className="skill">
            <FontAwesomeIcon icon={faDocker} size="3x" />

            <h3>DevOps & Automation</h3>

            <p>
              Experienced with modern development workflows, CI/CD pipelines,
              containerization, automation, and cloud-based tooling to support
              reliable software delivery, testing, and deployment.
            </p>

            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>

              {labelsSecond.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          {/* AI Engineering */}
          <div className="skill">
            <FontAwesomeIcon icon={faPython} size="3x" />

            <h3>AI Engineering & RAG</h3>

            <p>
              Building production-oriented AI applications using large language
              models, retrieval-augmented generation, agentic workflows, and
              modern AI orchestration frameworks. Experienced with document
              ingestion, embeddings, vector databases, hybrid retrieval,
              reranking, structured outputs, and AI evaluation.
            </p>

            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>

              {labelsThird.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
