import Image from "next/image";
import "./Gallery.css";

const images = Array.from({ length: 16 }, (_, i) => ({
  src: `/images/gallery/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Gallery moment ${i + 1}`,
}));

const rows = [
  images.slice(0, 6),
  images.slice(6, 11),
  images.slice(11, 16),
];

export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="gallery-heading">
          <span className="gallery-eyebrow">06 / MOMENTS & MEMORIES</span>

          <h2>
            A journey of <span>meaningful moments.</span>
          </h2>

          <p>
            A glimpse into the people, milestones and experiences that have
            shaped a journey of leadership and impact in healthcare.
          </p>
        </div>

        <div className="gallery-rows">
          {rows.map((row, rowIndex) => (
            <div
              className={`gallery-track-wrapper ${
                rowIndex % 2 === 1 ? "reverse" : ""
              }`}
              key={rowIndex}
            >
              <div className="gallery-track">
                {[...row, ...row].map((image, index) => (
                  <div className="gallery-card" key={`${image.src}-${index}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 75vw, 420px"
                      className="gallery-image"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="gallery-caption">
          Every moment tells a story. Every experience leaves an impact.
        </p>
      </div>
    </section>
  );
}