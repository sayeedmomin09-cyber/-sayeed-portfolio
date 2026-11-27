import { useState, useEffect } from "react";
import { certificates } from "../data/certificates";
import "./Certificates.css";

function CertificateCard({ certificate, onOpen }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="certificate-card">

      <button
        type="button"
        className="certificate-image"
        disabled={failed}
        onClick={() => onOpen(certificate)}
        aria-label={`View ${certificate.title}`}
      >
        {failed ? (
          <div className="certificate-placeholder">
            <span>◇</span>
            <p>Certificate preview unavailable</p>
          </div>
        ) : (
          <img
            src={certificate.image}
            alt={certificate.title}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </button>

      <span className="certificate-organization">
        {certificate.organization}
      </span>

      <h3>{certificate.title}</h3>

      <p>{certificate.description}</p>

      {!failed && (
        <button
          type="button"
          className="certificate-view"
          onClick={() => onOpen(certificate)}
        >
          View Certificate ↗
        </button>
      )}

    </article>
  );
}

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", close);

    return () => {
      window.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <section id="certificates" className="certificates-section">

      <span className="certificates-label">
        06 / ACHIEVEMENTS
      </span>

      <h2 className="certificates-heading">
        Proof of
        <br />
        <span>progress.</span>
      </h2>

      <p className="certificates-intro">
        Every certificate represents another step
        forward in my journey as a developer.
      </p>

      <div className="certificates-grid">

        {certificates.map((certificate) => (
          <CertificateCard
            key={certificate.id}
            certificate={certificate}
            onOpen={setSelected}
          />
        ))}

      </div>

      {selected && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >

          <button
            type="button"
            className="certificate-close"
            aria-label="Close certificate"
            autoFocus
            onClick={() => setSelected(null)}
          >
            ×
          </button>

          <img
            src={selected.image}
            alt={selected.title}
            onClick={(event) => event.stopPropagation()}
          />

        </div>
      )}

    </section>
  );
}