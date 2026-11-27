import "./Services.css";

const services = [
  {
    number: "01",
    name: "Business Website",
    price: "8,000",
    description:
      "Perfect for businesses, startups and professionals who want a strong online presence.",
    features: [
      "Modern responsive website",
      "Mobile-friendly design",
      "WhatsApp and email integration",
      "Business landing pages",
      "15 days minor-change support",
    ],
  },
  {
    number: "02",
    name: "Full Stack Website",
    price: "12,000+",
    description:
      "Dynamic websites with powerful backend functionality built around your business.",
    features: [
      "Frontend and backend development",
      "Database integration",
      "Login and authentication",
      "Custom website functionality",
      "15 days minor-change support",
    ],
  },
  {
    number: "03",
    name: "Custom Software",
    price: "30,000+",
    description:
      "Custom digital solutions designed to simplify your business operations.",
    features: [
      "Business management systems",
      "Custom admin dashboards",
      "Workflow automation",
      "Requirement-based development",
      "15 days minor-change support",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">

      <div className="services-top">
        <span>07 / FREELANCE SERVICES</span>

        <span className="services-available">
          <i></i>
          Open for projects
        </span>
      </div>

      <h2 className="services-heading">
        Your idea. My code.
        <br />
        <span>Our success.</span>
      </h2>

      <p className="services-intro">
        Have a business but no website?
        Need software to simplify your daily work?
        Let's build something that works for you.
      </p>

      <div className="services-grid">

        {services.map((service, index) => (
          <article
            key={service.number}
            className={`service-card ${
              index === 1 ? "service-featured" : ""
            }`}
          >

            <span className="service-number">
              {service.number} /
            </span>

            <h3>{service.name}</h3>

            <p className="service-description">
              {service.description}
            </p>

            <span className="service-starting">
              STARTING FROM
            </span>

            <div className="service-price">
              ₹{service.price}
            </div>

            <div className="service-features">

              {service.features.map((feature) => (
                <div key={feature}>
                  <span>✓</span>
                  {feature}
                </div>
              ))}

            </div>

            <a
              href={`https://wa.me/918485802369?text=${encodeURIComponent(
                `Hi! I'm interested in your ${service.name} service. Can we discuss my project?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="service-button"
            >
              Discuss Project ↗
            </a>

          </article>
        ))}

      </div>

      <div className="services-note">
        <h3>Transparent pricing. No surprises.</h3>

        <p>
          Final pricing depends on project requirements.
          Domain, hosting and third-party services are
          charged separately. Estimated annual domain
          and basic hosting budget starts around ₹2,000,
          depending on the selected services.
        </p>

        <p>
          All packages include 15 days of minor-change
          support after delivery. Major new features
          are quoted separately.
        </p>
      </div>

    </section>
  );
}