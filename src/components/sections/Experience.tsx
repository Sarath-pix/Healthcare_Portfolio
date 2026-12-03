
import {
  Hospital,
  Stethoscope,
  Eye,
  Activity,
  BriefcaseBusiness,
  Building2,
  Award,
  Crown,
} from "lucide-react";

const career = [
  {
    period: "1997 – 2004",
    role: "Assistant Manager – Marketing",
    organisation: "Kovai Medical Center & Hospital",
    location: "Coimbatore",
    icon: Hospital,
  },
  {
    period: "2005",
    role: "Manager – Marketing",
    organisation: "Vinayaka Mission Hospital",
    location: "Salem",
    icon: Stethoscope,
  },
  {
    period: "2006 – 2009",
    role: "Manager – Marketing",
    organisation: "Lotus Eye Care Hospital",
    location: "Coimbatore",
    icon: Eye,
  },
  {
    period: "2010 – 2011",
    role: "Senior Manager – Marketing",
    organisation: "Global Hospitals & Health City",
    location: "Chennai",
    icon: Activity,
  },
  {
    period: "2011 – 2012",
    role: "General Manager – Marketing",
    organisation: "Lotus Eye Care Hospital",
    location: "Coimbatore",
    icon: BriefcaseBusiness,
  },
  {
    period: "2013 – 2015",
    role: "General Manager – Marketing",
    organisation: "Be Well Hospitals",
    location: "Pudukottai",
    icon: Building2,
  },
  {
    period: "2015 – 2017",
    role: "Vice President – Marketing",
    organisation: "Sree Abirami Hospital",
    location: "Coimbatore",
    icon: Award,
  },
  {
    period: "2017 – Present",
    role: "Senior General Manager – Marketing",
    organisation: "Royal Care Super Speciality Hospital",
    location: "Coimbatore",
    icon: Crown,
    current: true,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        <div className="experience-heading">
          <span className="section-eyebrow">
            04 / PROFESSIONAL JOURNEY
          </span>

          <h2>
            A journey of <span>growth & leadership.</span>
          </h2>

          <p>
            Building a career through diverse healthcare institutions,
            strategic responsibilities and leadership roles.
          </p>
        </div>

        <div className="experience-timeline">
          {career.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className={`experience-item ${
                  item.current ? "current-role" : ""
                }`}
                key={`${item.organisation}-${item.period}`}
              >
                <div className="experience-marker">
                  <Icon size={20} strokeWidth={1.7} />
                </div>

                <div className="experience-card">
                  <div className="experience-card-top">
                    <span className="experience-period">
                      {item.period}
                    </span>

                    {item.current && (
                      <span className="current-badge">
                        Current Role
                      </span>
                    )}
                  </div>

                  <h3>{item.organisation}</h3>

                  <h4>{item.role}</h4>

                  <span className="experience-location">
                    <span className="location-dot" />
                    {item.location}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
