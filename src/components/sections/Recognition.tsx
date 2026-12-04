
import Image from "next/image";
import {
  Award,
  Trophy,
  Star,
  Building2,
  HeartHandshake,
  BriefcaseBusiness,
} from "lucide-react";

const recognitions = [
  {
    icon: BriefcaseBusiness,
    title: "Professional Excellence",
    description:
      "Recognition for meaningful contributions to healthcare marketing, institutional growth and professional development.",
  },
  {
    icon: Building2,
    title: "Institutional Recognition",
    description:
      "Acknowledgement of contributions towards institutional initiatives, organisational development and healthcare services.",
  },
  {
    icon: HeartHandshake,
    title: "Community Impact",
    description:
      "Appreciation for involvement in community healthcare initiatives, public welfare and outreach programmes.",
  },
];

export default function Recognition() {
  return (
    <section id="recognition" className="recognition-section">
      <div className="recognition-container">

        {/* SECTION HEADING */}
        <div className="recognition-heading">
          <span className="section-eyebrow">
            06 / RECOGNITION & ACHIEVEMENTS
          </span>

          <h2>
            Acknowledging <span>excellence.</span>
          </h2>

          <p>
            Recognising milestones, professional contributions
            and achievements throughout a career in healthcare.
          </p>
        </div>

        {/* FEATURED RECOGNITION */}
        <div className="featured-recognition">

          {/* CERTIFICATE IMAGE */}
          <div className="recognition-certificate">
            <Image
              src="/images/awards/limca-certificate.jpg"
              alt="Limca Book of Records certificate"
              fill
              sizes="(max-width: 800px) 90vw, 600px"
              className="certificate-image"
              priority
            />
          </div>

          {/* CERTIFICATE DESCRIPTION */}
          <div className="featured-recognition-content">

            <div className="recognition-label">
              <Award size={18} />
              <span>FEATURED RECOGNITION</span>
            </div>

            <h3>Limca Book of Records</h3>

            <p>
              A distinguished milestone in Venkatesan&apos;s professional
              journey, recognised through the Limca Book of Records.
              This achievement stands as an important highlight
              among his professional accomplishments.
            </p>

            <div className="recognition-highlight">
              <Trophy size={19} />
              <span>A notable milestone in his career</span>
            </div>

          </div>
        </div>

        {/* OTHER NOTABLE RECOGNITION */}
        <div className="other-recognition">

          <div className="other-recognition-heading">
            <span className="section-eyebrow">
              BEYOND THE MILESTONE
            </span>

            <h3>
              Other notable <span>recognition.</span>
            </h3>

            <p>
              Professional appreciation reflecting contributions
              across healthcare leadership, institutional development
              and community engagement.
            </p>
          </div>

          <div className="recognition-list">
            {recognitions.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="recognition-item"
                  key={item.title}
                >
                  <div className="recognition-item-icon">
                    <Icon size={20} />
                  </div>

                  <div className="recognition-item-content">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <Star
                    className="recognition-item-star"
                    size={16}
                  />
                </article>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
