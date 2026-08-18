import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../assets/styles/Timeline.scss";

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>

        <VerticalTimeline>
          {/* IDnow GmbH */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{
              background: "white",
              color: "rgb(39, 40, 34)",
            }}
            contentArrowStyle={{
              borderRight: "7px solid white",
            }}
            date="Jun 2019 - Present"
            iconStyle={{
              background: "#5000ca",
              color: "rgb(39, 40, 34)",
            }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Senior iOS Engineer
            </h3>

            <h4 className="vertical-timeline-element-subtitle">
              IDnow GmbH · Munich, Germany
            </h4>

            <p>
              Native iOS Development, SDK Development, Swift, SwiftUI, UIKit,
              NFC/eID, OCR, Biometrics, Liveness Detection, Computer Vision,
              Core ML, Software Architecture
            </p>
          </VerticalTimelineElement>

          {/* Pixels Trade */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Oct 2018 - May 2019"
            iconStyle={{
              background: "#5000ca",
              color: "rgb(39, 40, 34)",
            }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              iOS Developer
            </h3>

            <h4 className="vertical-timeline-element-subtitle">
              Pixels Trade · Tunis, Tunisia
            </h4>

            <p>
              Native iOS Development, Swift, UIKit, ARKit, SceneKit, Mobile
              Banking, Healthcare Applications, Application Architecture,
              Performance Optimization
            </p>
          </VerticalTimelineElement>

          {/* Trendy Soft Solutions */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Mar 2016 - Sep 2018"
            iconStyle={{
              background: "#5000ca",
              color: "rgb(39, 40, 34)",
            }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Co-Founder & iOS Developer
            </h3>

            <h4 className="vertical-timeline-element-subtitle">
              Trendy Soft Solutions · Tunis, Tunisia / Dubai, UAE
            </h4>

            <p>
              iOS Development, Product Development, Swift, UIKit, Mobile
              Architecture, Client Communication, MVP Development, Team
              Collaboration, Business Development
            </p>
          </VerticalTimelineElement>

          {/* 360 Medlink */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jan 2015 - Feb 2016"
            iconStyle={{
              background: "#5000ca",
              color: "rgb(39, 40, 34)",
            }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Mobile Applications Developer
            </h3>

            <h4 className="vertical-timeline-element-subtitle">
              360 Medlink · Montreal, Canada
            </h4>

            <p>
              iOS Development, Healthcare Applications, Mobile Architecture,
              Accessibility, User Engagement, Team Leadership, Remote Team
              Collaboration
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
