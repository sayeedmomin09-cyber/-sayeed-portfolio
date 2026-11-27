import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">

      <div className="portfolio-footer-grid">

        <div className="footer-brand">
          <span>DESIGNED & DEVELOPED BY</span>

          <h2>Sayeed Momin.</h2>

          <p>
            Developer. Freelancer. Problem solver.
          </p>

          <p>
            Building digital experiences from Goa, India.
          </p>
        </div>

        <div className="footer-column">
          <span>EXPLORE</span>

          <a href="#about">About Me</a>
          <a href="#work">Selected Work</a>
          <a href="#skills">My Skills</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <span>FOLLOW ME</span>

          <a
            href="https://github.com/sayeedmomin09-cyber"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/sayeed-momin-381398321/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://wa.me/918485802369"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ↗
          </a>

          <a href="mailto:sayeedmomin09@gmail.com">
            Email ↗
          </a>

        </div>

      </div>

      <div className="portfolio-footer-bottom">

        <p>© {year} Sayeed Momin. All rights reserved.</p>

        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          Back to top ↑
        </button>

      </div>

    </footer>
  );
}