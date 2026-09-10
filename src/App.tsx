import { useEffect, useState } from "react";
import "./App.css";
import "./header.css";
import "./intro.css";

const skills = {
  key: ["Python", "C", "MySQL", "JavaScript", "React", "Artificial Intelligence", "Data Science", "IoT", "Embedded Systems", "PCB Design"],
  software: ["Arduino IDE", "KiCad", "Eagle CAD", "Canva", "VS Code", "Git", "GitHub"],
  professional: ["PCB Designing", "3D Designing & Printing", "Laser Cutting", "IoT Development", "Embedded Systems"],
};

const patents = [
  {
    image: "/assets/patent1.png",
    title: "Development of Vehicle Monitoring System",
    application: "Application Number: 202411025837",
    date: "May 17, 2024",
  },
  {
    image: "/assets/patent2.png",
    title: "Integrated Solar-Electric Vehicle Power System with High-Efficiency Battery Managenment",
    application: "Application Number: 202411001779",
    date: "February 02, 2024",
  },
];

const softwareProjects = [
  {
    image: "/assets/lr.png",
    title: "Life Remedy Physio & Rehabilitation Center",
    description: "Healthcare website for Life Remedy Physio & Rehabilitation Center.",
    technologies: "React, TypeScript",
    date: "August 22, 2026",
    link: "https://www.lrphysiotherapy.in/",
  },
  {
    image: "/assets/netsec.png",
    title: "NetSec",
    description: "Web-based cybersecurity project focused on network security.",
    technologies: "React, TypeScript",
    date: "January 21, 2026",
    link: "https://netsec.iamabhay0211.site/",
  },
  {
    image: "/assets/birthday.png",
    title: "Unique Birthday Wishes",
    description: "Wish your friends and family with unique birthday wishes.",
    technologies: "HTML, CSS, JavaScript",
    date: "August 01, 2024",
    link: "https://birthdaywishbyabhay.vercel.app/",
  },
  {
    image: "/assets/links.png",
    title: "My Links",
    description: "You can find all my links here.",
    technologies: "HTML, CSS, JavaScript",
    date: "December 22, 2023",
    link: "https://iamabhay-links.vercel.app/",
  },
];

const hardwareProjects = [
  {
    image: "/assets/drone.png",
    title: "Smart Drone",
    description: "A Smart Drone with a camera and a GPS module.",
    date: "November 02, 2024",
  },
  {
    image: "/assets/2dplotter.png",
    title: "2D Plotter",
    description: "A DIY 2D Plotter to draw shapes and designs on paper.",
    date: "October 20, 2024",
  },
];

const achievements = [
  ["fas fa-trophy", "IETE Project Expo Winner", "PIET", "/assets/certificates/IETE.jpg"],
  ["fas fa-trophy", "Co-Ordinator SIH 2023 Grand Final", "PIET", "/assets/certificates/sih.jpeg"],
  ["fas fa-trophy", "IETE MEMBERSHIP", "IETE ISF PIET", "/assets/certificates/ietemembership.jpeg"],
  ["fas fa-medal", "Regional Meet", "Amity University", "/assets/certificates/reginonalmeet.jpeg"],
  ["fas fa-medal", "Hero Campus Challenge Season 9", "UnStop", "/assets/certificates/hero.jpeg"],
  ["fas fa-trophy", "G20 Project Exhibition", "PIET", "/assets/certificates/G20.jpeg"],
  ["fas fa-mobile-alt", "Android App Development", "Pregrad", "/assets/certificates/pregrad.png"],
  ["fas fa-trophy", "Flipkart Grid 5.0", "Flipkart", "/assets/certificates/flipkart.jpeg"],
  ["fas fa-certificate", "Python Programming", "Internshala", "/assets/certificates/python.png"],
] as const;

const gallery = [
  ["/assets/iete.jpg", "IETE Project Expo Winner", "Won first prize in IETE Project Exhibition at PIET"],
  ["/assets/hi.jpg", "HackIndia", "Co-Ordinator at HackIndia 2024 at PIET"],
  ["/assets/sih.JPG", "SIH 2023 Grand Final", "Co-Ordinator at Smart India Hackathon 2023 Grand Final at PIET"],
  ["/assets/iifa1.png", "IIFA 2025", "Attended IIFA 2025 at Jaipur"],
  ["/assets/ietebhavan.jpg", "IETE Project Expo", "Participated in IETE Project Expo at IETE Bhavan Jaipur"],
  ["/assets/bootcamp.jpg", "IDE Bootcamp", "Co-Ordinator at IDE Bootcamp at PIET organized by AICTE"],
  ["/assets/manipal.jpg", "Manipal University Project Expo", "Participated in Manipal University Project Expo"],
  ["/assets/dandiynight.jpg", "Dandiya Night", "Enjoyed Dandiya Night 2024 at PIET"],
  ["/assets/aarohan.png", "Stand Up Comedy", "Standup Comedy at AAROHAN 2025 at PIET"],
] as const;

const socials = [
  ["fab fa-github", "GitHub", "https://github.com/abhaychoudhary0211"],
  ["fab fa-linkedin", "LinkedIn", "https://www.linkedin.com/in/abhay-choudhary-2b71b4295/"],
  ["fab fa-facebook", "Facebook", "https://www.facebook.com/share/16LVeKwYdp/"],
  ["fab fa-discord", "Discord", "https://discord.gg/U7jfbFQ6CV"],
  ["fab fa-youtube", "YouTube", "https://youtube.com/@indian_esports_officials"],
  ["fab fa-telegram", "Telegram", "https://t.me/TITANSOFBGMI"],
] as const;

function Heading({ children }: { children: string }) {
  return (
    <div className="look-at-patents">
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
const [showTop, setShowTop] = useState(false);
  const [loading, setLoading] = useState(true);  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setLoading(false), 1500);
    const onScroll = () => setShowTop(window.scrollY > 500);

    window.addEventListener("scroll", onScroll);

    return () => {
      window.clearTimeout(loaderTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
const closeMenu = () => setMenuOpen(false);
  return (
    <>
      {loading && (
        <div className="page-loader">
          <div className="loader-orbit">
            <img src="/assets/logo.png" alt="" />
          </div>
          <div className="loader-name">ABHAY</div>
          <div className="loader-subtitle">FULL STACK DEVELOPER</div>
          <div className="loader-bar"><span /></div>
        </div>
      )}
<div className="rgb-background" aria-hidden="true"></div><nav className="navbar">
        <div className="nav-brand">
          <img loading="lazy" decoding="async" src="/assets/logo.png" alt="Abhay Choudhary" className="nav-logo" />
          <span className="nav-name">Abhay Choudhary</span>
        </div>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span><span></span><span></span>
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {[
            ["home", "Home"],
            ["patents", "Patents"],
            ["projects", "Projects"],
            ["skills", "Skills"],
            ["achievements", "Achievements"],
            ["gallery", "Gallery"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-link" onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div id="particles">
          <div id="intro">
            <h2 className="intro-title">Abhay Choudhary</h2>
            <div className="info-section">
              <p>👋 Hi, I'm <span className="highlight">Abhay Choudhary</span>, a Full Stack Developer passionate about building modern web applications.</p>
<p>💻 I build responsive, scalable, and user-focused applications across frontend and backend technologies.</p>
<p>🚀 I enjoy turning ideas into complete digital products and solving real-world problems through technology.</p>
            </div>
            <hr className="intro-divider" />
          </div>
        </div>
      </section>

      <Heading>Look at my Patents</Heading>

      <section id="patents" className="section">
        <div className="section-container">
          <div className="patents-grid">
            {patents.map((p) => (
              <div className="patent-card" key={p.title}>
                <div className="patent-image">
                  <img loading="lazy" decoding="async" src={p.image} alt={p.title} />
                </div>
                <div className="patent-info">
                  <h3>{p.title}</h3>
                  <p>{p.application}</p>
                  <p className="patent-date">Date: {p.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Heading>My Projects</Heading>

      <section id="projects" className="section">
        <div className="section-container">
          <div className="projects-grid">
            <div className="project-category">
              <h3 className="category-title">Software Projects</h3>
              <div className="project-cards">
                {softwareProjects.map((p) => (
                  <div className="project-card" key={p.title}>
                    <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                      <img loading="lazy" decoding="async" src={p.image} alt={p.title} className="project-image" />
                      <div className="project-info">
                        <h4>{p.title}</h4>
                        <p>{p.description}</p>
                        <p className="project-tech">Technologies: {p.technologies}</p>
                        <p className="project-date">Date: {p.date}</p>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-category">
              <h3 className="category-title">Hardware Projects</h3>
              <div className="project-cards">
                {hardwareProjects.map((p) => (
                  <div className="project-card" key={p.title}>
                    <img loading="lazy" decoding="async" src={p.image} alt={p.title} className="project-image" />
                    <div className="project-info">
                      <h4>{p.title}</h4>
                      <p>{p.description}</p>
                      <p className="project-date">Date: {p.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="look-at-skills">
        <span>My Skills</span>
      </div>

      <section id="skills" className="section">
        <div className="section-container">
          <div className="skills-grid">
            {[
              ["Key Skills", skills.key],
              ["Software's Known", skills.software],
              ["Professional Experience", skills.professional],
            ].map(([title, items]) => (
              <div className="skill-category" key={title as string}>
                <h3 className="category-title">{title}</h3>
                <div className="skill-list">
                  {(items as string[]).map((skill) => (
                    <div className="skill-item" key={skill}>
                      <i className="fas fa-code"></i>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Heading>My Achievements</Heading>

      <section id="achievements" className="section">
        <div className="section-container">
          <div className="achievements-grid">
            {achievements.map(([icon, title, org, certificate]) => (
              <div className="achievement-card" key={title}>
                <i className={icon}></i>
                <h4>{title}</h4>
                <p>{org}</p>
                <a href={certificate} target="_blank" rel="noreferrer" className="certificate-link">
                  View Certificate
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Heading>My Gallery</Heading>

      <section id="gallery" className="section">
        <div className="section-container">
          <div className="gallery-grid">
            {gallery.map(([image, title, description]) => (
              <div className="gallery-item" key={title}>
                <img loading="lazy" decoding="async" src={image} alt={title} />
                <div className="gallery-overlay">
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="look-at-contact">
        <span>Contact Me</span>
      </div>

      <section id="contact" className="section">
        <div className="section-container">
          <div className="contact-grid">
            <div className="contact-info">
              <h3 className="category-title">Get in Touch</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div className="contact-text">
                    <h4>Email</h4>
                    <p>abhaychoudhary888888@gmail.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <div className="contact-text">
                    <h4>Phone</h4>
                    <p>+91 6378464141</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div className="contact-text">
                    <h4>Location</h4>
                    <p>Jaipur, Rajasthan, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="social-links">
              <h3 className="category-title">Connect With Me</h3>
              <div className="social-grid">
                {socials.map(([icon, name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" className="social-item">
                    <i className={icon}></i>
                    <span>{name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {showTop && (
        <button
          className="top-button visible"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <i className="fas fa-arrow-up"></i>
        </button>
      )}

      <footer className="footer">
        <div className="footer-content">
          <p className="copyright">Copyright © 2025 Abhay Choudhary. All rights reserved.</p>
          <p className="made-with-love">Made with ❤️ by Abhay Ghasal</p>
        </div>
      </footer>
    </>
  );
}

export default App;
















