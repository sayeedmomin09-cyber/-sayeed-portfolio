import {
  ArrowUpRight,
  Monitor,
  Code2,
  Rocket,
  MessageCircle,
} from "lucide-react";

import MagneticButton from "../components/MagneticButton";
import "./About.css";

const services = [
  {
    number: "01",
    category: "DESIGN",
    icon: Monitor,
    title: "Make it stand out.",
    description:
      "Modern, responsive websites that reflect your brand and create a memorable first impression.",
  },
  {
    number: "02",
    category: "DEVELOP",
    icon: Code2,
    title: "Make it work.",
    description:
      "Functional websites, full-stack applications and custom software built around your business needs.",
  },
  {
    number: "03",
    category: "DELIVER",
    icon: Rocket,
    title: "Make it live.",
    description:
      "From development to deployment, I help bring your project online with post-launch support.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-header reveal">
        <span className="about-label">
          01 / BEHIND THE CODE
        </span>

        <div className="freelance-status">
          <span className="freelance-dot"></span>
          Open for freelance projects
        </div>
      </div>

      <h2 className="about-heading reveal">
        You bring the idea.
        <br />
        I bring it <span>to life.</span>
      </h2>

      <div className="about-content">

        <div className="about-description reveal">

          <h3>
            Hey, I'm Sayeed 👋
          </h3>

          <p>
            A freelance full-stack developer and
            final-year BCA student based in Goa, India.
          </p>

          <p>
            I help businesses, startups and individuals
            turn their ideas into modern websites,
            powerful web applications and practical
            digital solutions.
          </p>

          <p>
            Whether you're launching a new business,
            upgrading your existing website or building
            something completely from scratch,
            I'm here to help.
          </p>

          <p className="about-highlight">
            Your vision. My code. Our creation.
          </p>

          <a
            className="about-project-link"
            href="#work"
          >
            Explore my work
            <ArrowUpRight size={19} />
          </a>

        </div>

        <div className="about-magnetic reveal">
          <MagneticButton
            href="https://wa.me/918485802369"
          >
            Let's talk
            <ArrowUpRight size={19} />
          </MagneticButton>
        </div>

      </div>

      <div className="about-services">

        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              className="about-service-card reveal"
              key={service.number}
            >

              <div className="service-card-top">
                <span>
                  {service.number} / {service.category}
                </span>

                <ArrowUpRight size={20} />
              </div>

              <div className="service-icon">
                <Icon size={35} strokeWidth={1.4} />
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </article>
          );
        })}

      </div>

      <div className="about-cta reveal">

        <div>
          <span>HAVE SOMETHING IN MIND?</span>

          <h3>Let's build it together.</h3>

          <p>
            Great projects start with a simple conversation.
          </p>
        </div>

        <a
          href="https://wa.me/918485802369"
          target="_blank"
          rel="noopener noreferrer"
          className="about-whatsapp"
        >
          <MessageCircle size={21} />
          Say hello
          <ArrowUpRight size={18} />
        </a>

      </div>

    </section>
  );
}