
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  Target,
  Users,
  TrendingUp,
  BriefcaseBusiness,
  HeartPulse,
  Quote,
} from "lucide-react";

const qualities = [
  {
    icon: HeartHandshake,
    title: "People First",
    description:
      "Committed to making healthcare accessible and meaningful.",
  },
  {
    icon: Lightbulb,
    title: "Strategic Thinking",
    description:
      "Designing and implementing impactful marketing strategies.",
  },
  {
    icon: Users,
    title: "Community Focus",
    description:
      "Building lasting relationships through public engagement.",
  },
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    description:
      "Focused on institutional growth and continuous improvement.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">

      <div className="container">

        {/* SECTION HEADING */}

        <div className="about-heading">

          <span className="section-label">
            01 / ABOUT ME
          </span>

          <h2>
            Leadership built on
            <br />
            <span className="gradient-text">
              purpose and people.
            </span>
          </h2>

          <p>
            A professional journey shaped by experience,
            strategic thinking and a commitment to better
            healthcare services.
          </p>

        </div>


        {/* MAIN ABOUT GRID */}

        <div className="about-grid">


          {/* LEFT: EXECUTIVE PROFILE */}

          <div className="about-story">

            <div className="about-story-top">

              <span className="about-index">
                01 — PROFESSIONAL OVERVIEW
              </span>

              <ArrowUpRight size={19} />

            </div>


            <h3>
              From market understanding to
              <span> healthcare leadership.</span>
            </h3>


            <p className="overview-description">
              A career built across two industries, bringing
              together marketing experience, institutional
              development and a commitment to community impact.
            </p>


            {/* CAREER MILESTONES */}

            <div className="overview-stats">

              {/* FMCG EXPERIENCE */}

              <div className="overview-stat">

                <div className="overview-stat-icon">
                  <BriefcaseBusiness size={21} />
                </div>

                <span className="overview-stat-value">
                  11 Years
                </span>

                <strong>
                  FMCG Experience
                </strong>

                <p>
                  Strong foundations in market understanding
                  and business development.
                </p>

              </div>


              {/* HEALTHCARE EXPERIENCE */}

              <div className="overview-stat">

                <div className="overview-stat-icon">
                  <HeartPulse size={21} />
                </div>

                <span className="overview-stat-value">
                  1997
                </span>

                <strong>
                  Healthcare Journey
                </strong>

                <p>
                  Building experience in healthcare services
                  and institutional growth.
                </p>

              </div>

            </div>


            {/* GUIDING PRINCIPLE */}

            <div className="about-quote">

              <span>
                <Quote size={14} />
                GUIDING PRINCIPLE
              </span>

              <blockquote>
                &quot;Serving people for better life.&quot;
              </blockquote>

            </div>

          </div>


          {/* RIGHT: LEADERSHIP AND EDUCATION */}

          <div className="about-side">


            {/* LEADERSHIP PHILOSOPHY */}

            <div className="about-philosophy">

              <div className="about-card-heading">

                <Target size={19} />

                <span>
                  MY LEADERSHIP PHILOSOPHY
                </span>

              </div>


              <h3>
                Quality.
                <span> Trust.</span>
                <br />
                Leadership.
              </h3>


              <p>
                Striving to achieve excellence through
                continuous self-updating and a commitment
                to serving people better.
              </p>


              <div className="philosophy-footer">

                <span>
                  THE GOAL
                </span>

                <strong>
                  #1 in Quality, Trust and Leadership
                </strong>

              </div>

            </div>


            {/* ACADEMIC BACKGROUND */}

            <div className="about-education">

              <div className="about-card-heading">

                <BookOpen size={19} />

                <span>
                  ACADEMIC BACKGROUND
                </span>

              </div>


              {/* POSTGRADUATION */}

              <div className="education-item">

                <span>1985</span>

                <div>

                  <strong>
                    Master of Arts
                  </strong>

                  <p>
                    Economics · Bharathiar University
                  </p>

                </div>

              </div>


              <div className="education-divider" />


              {/* UNDERGRADUATION */}

              <div className="education-item">

                <span>1983</span>

                <div>

                  <strong>
                    Bachelor of Arts
                  </strong>

                  <p>
                    Economics · University of Madras
                  </p>

                </div>

              </div>


              {/* COLLEGE NAME — MENTIONED ONCE */}

              <div className="education-note">
                CBM COLLEGE, COIMBATORE
              </div>

            </div>

          </div>

        </div>


        {/* PROFESSIONAL APPROACH */}

        <div className="qualities-heading">

          <span className="section-label">
            PROFESSIONAL APPROACH
          </span>

          <h3>
            What defines my{" "}
            <span className="gradient-text">
              approach.
            </span>
          </h3>

        </div>


        {/* QUALITY CARDS */}

        <div className="qualities-grid">

          {qualities.map((quality, index) => {

            const Icon = quality.icon;

            return (

              <div
                className="quality-card"
                key={quality.title}
              >

                <span className="quality-number">
                  0{index + 1}
                </span>


                <div className="quality-icon">
                  <Icon size={21} />
                </div>


                <h4>
                  {quality.title}
                </h4>


                <p>
                  {quality.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}
