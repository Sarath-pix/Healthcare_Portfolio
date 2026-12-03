
import Image from "next/image";
import {
  Lightbulb,
  HeartPulse,
  Users,
  Building2,
  TrendingUp,
  Target,
  HandHeart,
} from "lucide-react";

const initiativeGroups = [
  {
    icon: HeartPulse,
    title: "Community Healthcare Initiatives",
    items: [
      "Supported cardiac care initiatives through projects such as Rovin and Gift of Life.",
      "Expanded access to eye care through Golden Eye Care Services and Sarkarai Kangal.",
      "Extended healthcare outreach through Kan Oli and New Lease of Life.",
    ],
  },
  {
    icon: Users,
    title: "Specialised Community Welfare",
    items: [
      "Promoted senior citizen wellness through the Be Well Senior Citizens Health Club.",
      "Supported maternal healthcare awareness through the Be Well Pregnant Women Club.",
      "Facilitated BLS training for auto and ambulance drivers.",
    ],
  },
  {
    icon: Building2,
    title: "Institutional Development",
    items: [
      "Contributed to initiatives associated with Trauma Care Centre development.",
      "Participated in significant institutional events, including Blood Bank inaugurations.",
      "Supported corporate engagement and hospital-level initiatives.",
    ],
  },
];

const contributions = [
  {
    icon: Users,
    title: "Beneficiary Growth",
    description:
      "Contributed to increasing healthcare beneficiaries.",
  },
  {
    icon: TrendingUp,
    title: "Market Expansion",
    description:
      "Contributed to increasing institutional market share.",
  },
  {
    icon: Target,
    title: "Strategic Development",
    description:
      "Designed and implemented new marketing strategies.",
  },
  {
    icon: HandHeart,
    title: "Social Impact",
    description:
      "Supported economically disadvantaged patients and community projects.",
  },
];

export default function Initiatives() {
  return (
    <section id="initiatives" className="initiatives-section">
      <div className="initiatives-container">

        {/* SECTION HEADING */}
        <div className="initiatives-heading">
          <span className="section-eyebrow">
            05 / INITIATIVES & IMPACT
          </span>

          <h2>
            Driving healthcare <span>innovation.</span>
          </h2>

          <p>
            Contributing to institutional development, healthcare
            innovation and meaningful community engagement.
          </p>
        </div>

        {/* MAIN CONTENT AND IMAGES */}
        <div className="initiatives-layout">

          {/* LEFT: INITIATIVE CONTENT */}
          <div className="initiatives-content">

            {/* FEATURED TECHNOLOGY INITIATIVE */}
            <div className="featured-initiative">
              <div className="featured-icon">
                <Lightbulb size={20} />
              </div>

              <div>
                <span className="featured-label">
                  FEATURED TECHNOLOGY INITIATIVE
                </span>

                <h3>Zyoptix Supracor Technology Launch</h3>

                <p>
                  A landmark technology initiative at Lotus Eye Care Hospital, introducing advanced vision correction technology to the region.
                </p>

                <span className="initiative-source">
                  10 July 2011
                </span>
              </div>
            </div>

            {/* INITIATIVE CATEGORIES */}
            <div className="initiative-groups">
              {initiativeGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <article
                    className="initiative-group"
                    key={group.title}
                  >
                    <div className="initiative-group-heading">
                      <div className="initiative-group-icon">
                        <Icon size={19} />
                      </div>

                      <h3>{group.title}</h3>
                    </div>

                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          {/* RIGHT: PHOTOGRAPHS */}
          <div className="initiatives-visuals">

            <figure className="initiative-photo initiative-photo-main">
              <Image
                src="/images/initiatives/community/zyoptix-launch.jpg"
                alt="Zyoptix Supracor technology launch at Lotus Eye Care Hospital"
                fill
                sizes="(max-width: 800px) 100vw, 35vw"
              />

              <div className="initiative-photo-overlay" />

              <figcaption>
                <span>TECHNOLOGY INITIATIVE</span>
                Zyoptix Supracor Launch
              </figcaption>
            </figure>

            <figure className="initiative-photo initiative-photo-secondary">
              <Image
                src="/images/initiatives/csr/community-outreach.jpg"
                alt="Community healthcare and welfare initiative"
                fill
                sizes="(max-width: 800px) 100vw, 35vw"
              />

              <div className="initiative-photo-overlay" />

              <figcaption>
                <span>COMMUNITY ENGAGEMENT</span>
                Healthcare & Social Welfare
              </figcaption>
            </figure>

          </div>
        </div>

        {/* STRATEGIC CONTRIBUTIONS */}
        <div className="contributions-panel">

          <div className="contributions-heading">
            <span>STRATEGIC CONTRIBUTIONS</span>

            <h3>
              Strategic Contributions & Institutional Impact
            </h3>
          </div>

          <div className="contributions-grid">
            {contributions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="contribution-item"
                  key={item.title}
                >
                  <Icon size={21} strokeWidth={1.7} />

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
