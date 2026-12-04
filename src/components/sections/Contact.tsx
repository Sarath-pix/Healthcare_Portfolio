"use client";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const contactDetails = [
  {
    label: "EMAIL",
    value: "venkatesancvm@gmail.com",
    href: "mailto:venkatesancvm@gmail.com",
    icon: Mail,
  },
  {
    label: "PHONE",
    value: "+91 98420 27596",
    href: "tel:+919842027596",
    icon: Phone,
  },
  {
    label: "LINKEDIN",
    value: "Venkatesan Mahalingam",
    href: "https://www.linkedin.com/in/venkatesan-mahalingam-66b86824/",
    icon: null,
  },
  {
    label: "LOCATION",
    value: "Coimbatore, India",
    href: null,
    icon: MapPin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading contact-heading">
          <span className="section-eyebrow">
            07 / GET IN TOUCH
          </span>

          <h2>
            Let&apos;s <span>connect.</span>
          </h2>

          <p>
            Open to meaningful conversations, professional
            collaborations and opportunities to create a
            greater impact in healthcare.
          </p>
        </div>

        {/* Contact Content - Vertical Layout */}
        <div
          className="contact-content contact-content-centered"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            gap: "48px",
            width: "100%",
            marginTop: "55px",
          }}
        >

          {/* Introductory Text */}
          <div
            className="contact-intro"
            style={{
              width: "100%",
              maxWidth: "850px",
              textAlign: "left",
              margin: 0,
            }}
          >
            <h3>
              Building meaningful connections.
              <br />
              Creating <span>lasting impact.</span>
            </h3>

            <p>
              Whether it&apos;s a professional opportunity,
              collaboration or simply exchanging ideas,
              feel free to reach out.
            </p>
          </div>

          {/* Contact Details */}
          <div
            className="contact-details"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, minmax(0, 1fr))",
              gap: "18px",
              width: "100%",
              maxWidth: "1100px",
            }}
          >
            {contactDetails.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <div className="contact-icon">
                    {Icon ? (
                      <Icon size={19} strokeWidth={1.7} />
                    ) : (
                      <span className="linkedin-mark">in</span>
                    )}
                  </div>

                  <div className="contact-info">
                    <span className="contact-label">
                      {item.label}
                    </span>

                    <span className="contact-value">
                      {item.value}
                    </span>
                  </div>

                  {item.href && (
                    <ArrowUpRight
                      size={18}
                      className="contact-arrow"
                    />
                  )}
                </>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={
                    item.label === "LINKEDIN"
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.label === "LINKEDIN"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="contact-item"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.label}
                  className="contact-item contact-static"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 700px) {
          .contact-details {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
