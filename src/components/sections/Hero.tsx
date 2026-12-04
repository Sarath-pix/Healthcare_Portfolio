
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  MapPin,
  RotateCcw,
} from "lucide-react";

export default function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped((previous) => !previous);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid container">

        {/* LEFT: INTRODUCTION */}

        <div className="hero-content">

          <div className="hero-status">
            <span className="status-dot" />
            HEALTHCARE MARKETING & LEADERSHIP
          </div>

          <p className="hero-location">
            <MapPin size={13} />
            COIMBATORE, INDIA
          </p>

          <h1>
            Venkatesan
            <br />
            <span className="gradient-text">
              Mahalingam.
            </span>
          </h1>

          <h2>
            Senior General Manager
            <span> / Marketing</span>
          </h2>

          <p className="hero-description">
            Building meaningful connections between healthcare
            institutions and the communities they serve through
            strategic marketing, institutional growth and
            purpose-driven leadership.
          </p>

          {/* EXPERIENCE HIGHLIGHT */}

          <div className="hero-experience">
            <div className="experience-icon">
              <Award size={20} />
            </div>

            <div>
              <strong>Healthcare Since 1997</strong>
              <span>
                Decades of experience in healthcare marketing
              </span>
            </div>
          </div>

          {/* ACTION BUTTONS */}

          <div className="hero-actions">
            <a href="#gallery" className="btn-primary">
              A look back at the Journey
              <ArrowUpRight size={17} />
            </a>

            <a href="#about" className="btn-outline">
              Discover More
            </a>
          </div>

          {/* SCROLL INDICATOR */}

          <a href="#about" className="hero-scroll">
            <ArrowDown size={15} />
            SCROLL TO EXPLORE
          </a>

        </div>

        {/* RIGHT: INTERACTIVE PROFILE */}

        <div className={`hero-visual ${isFlipped ? "is-flipped" : ""}`}>

          {/* AMBIENT GLOW */}

          <div className="hero-photo-glow" />

          {/* DECORATIVE ORBITS */}

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          {/* 3D FLIP CARD */}

          <button
            type="button"
            className={`hero-flip-card ${isFlipped ? "is-flipped" : ""}`}
            onClick={toggleFlip}
            aria-label={
              isFlipped
                ? "Return to profile portrait"
                : "View professional identity"
            }
            aria-pressed={isFlipped}
          >

            <div className="hero-flip-inner">

              {/* FRONT */}

              <div className="hero-flip-face hero-flip-front">

                <div className="profile-image-wrapper">
                  <Image
                    src="/images/profile/venkatesan.png"
                    alt="Venkatesan Mahalingam"
                    width={600}
                    height={800}
                    priority
                    className="profile-image"
                  />
                </div>

                <div className="profile-caption">
                  <span>PROFESSIONAL PROFILE</span>
                  <strong>
                    Healthcare Marketing Leader
                  </strong>
                </div>

              </div>

              {/* BACK */}

              <div className="hero-flip-face hero-flip-back">

                <div className="flip-back-content">

                  <div className="flip-back-top">
                    <div className="flip-back-icon">
                      <BriefcaseBusiness size={21} />
                    </div>

                    <span>01 / PROFILE</span>
                  </div>

                  <h2>
                    Venkatesan
                    <span>Mahalingam.</span>
                  </h2>

                  <p className="flip-back-designation">
                    Senior General Manager
                    <span> / Marketing</span>
                  </p>

                  <div className="flip-back-divider" />

                  <span className="flip-back-label">
                    PROFESSIONAL PHILOSOPHY
                  </span>

                  <p className="flip-back-message">
                    A professional journey dedicated to
                    strengthening healthcare institutions
                    and building meaningful connections
                    with communities.
                  </p>

                  <div className="flip-back-footer">
                    <RotateCcw size={14} />
                    RETURN TO PORTRAIT
                  </div>

                </div>

              </div>

            </div>

          </button>

          {/* FLOATING EXPERIENCE CARD */}

          <div className="floating-card">

            <span className="floating-indicator" />

            <div>
              <strong>11 Years</strong>
              <span>FMCG Experience</span>
            </div>

          </div>

          {/* DECORATIVE TEXT */}

          <div className="hero-decoration">
            LEADERSHIP · STRATEGY · IMPACT
          </div>

        </div>

      </div>
    </section>
  );
}
