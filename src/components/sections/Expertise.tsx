
import {
  ChartNoAxesCombined,
  Target,
  Megaphone,
  HeartHandshake,
  CalendarDays,
  HandHeart,
} from "lucide-react";

const expertiseAreas = [
  {
    icon: ChartNoAxesCombined,
    title: "Healthcare Marketing & Growth",
    description:
      "Driving market development, beneficiary growth and institutional visibility.",
  },
  {
    icon: Target,
    title: "Strategic Planning",
    description:
      "Developing and implementing focused marketing strategies.",
  },
  {
    icon: Megaphone,
    title: "Public Awareness Initiatives",
    description:
      "Organising awareness campaigns, health walks and educational programmes.",
  },
  {
    icon: HeartHandshake,
    title: "Community Health Projects",
    description:
      "Building outreach initiatives that make healthcare more accessible.",
  },
  {
    icon: CalendarDays,
    title: "Events & Corporate Engagement",
    description:
      "Managing institutional events, inaugurations and corporate relationships.",
  },
  {
    icon: HandHeart,
    title: "CSR & Social Impact",
    description:
      "Leading community service and socially responsible healthcare initiatives.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="expertise-section">
      <div className="expertise-container">
        <div className="expertise-heading">
          <span className="section-eyebrow">03 / AREAS OF EXPERTISE</span>

          <h2>
            Expertise that creates <span>impact.</span>
          </h2>

          <p>
            Bringing healthcare institutions closer to the communities they
            serve.
          </p>
        </div>

        <div className="expertise-grid">
          {expertiseAreas.map((item) => {
            const Icon = item.icon;

            return (
              <article className="expertise-card" key={item.title}>
                <div className="expertise-icon">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="expertise-card-glow" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
