'use client';

import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <section id="hero" className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroWithImage}>
            <div className={styles.heroLeft}>
              <h1>👋 Hello, I'm <span className={styles.heroName}>Keshav Reddy</span></h1>
              <p>Aspiring Software Engineer | Full Stack Developer | SDET Automation Engineer</p>
              <div className={styles.heroButtons}>
                <a href="/resume.pdf" download className={styles.primaryBtn}>View Resume</a>
                <a href="#contact" className={styles.secondaryBtn}>Get in Touch</a>
              </div>
            </div>
            <div className={styles.imageContainer}>
              <img src="/profile.jpg" alt="Keshav Reddy" className={styles.heroImage} />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={styles.about}>
        <div className={styles.aboutContent}>
          <h2>About Me</h2>
          <p>
            I'm Keshav Reddy, a passionate Full Stack Developer and aspiring Software Engineer with a strong foundation in building scalable applications and robust backend systems. I thrive on turning complex problems into elegant, user-friendly solutions through clean code and thoughtful design.
          </p>
          <p>
            💻 With hands-on experience in Java, Spring Boot, React.js, Node.js, Python, and cloud technologies, I'm driven by the challenge of crafting systems that not only work but excel. I'm also deeply invested in Machine Learning and AI applications, exploring how these transformative technologies can solve real-world problems effectively.
          </p>
          <p>
            <strong>Beyond Coding:</strong> 📸 I'm a creative soul with diverse interests. Photography and video editing are my outlets for meticulous, detail-oriented work—I take thousands of photos, edit them thoughtfully, and enjoy the craftsmanship even if they never see the light of day. 😄 I also love creating healthy, funny memes in my free time to make people laugh and brighten their day. ♟️ Playing chess, 📚 reading books, and exploring new ideas keep my mind sharp and inspired.
          </p>
          <p>
            I believe in continuous learning and bringing creativity to everything I do. Whether it's code, content, or casual conversations, I'm committed to excellence and collaboration. Let's build something amazing together! 🚀
          </p>
          <div className={styles.aboutSocial}>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://github.com/KeshavReddyD" target="_blank" rel="noopener noreferrer" title="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/keshavrdyy/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#contact" className={styles.contactLink} title="Contact">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className={styles.skills}>
        <h2>My Skills</h2>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCategory}>
            <h3>Frontend</h3>
            <p>React.js, Next.js, HTML5, CSS3, JavaScript, TypeScript</p>
          </div>
          <div className={styles.skillCategory}>
            <h3>Backend</h3>
            <p>Node.js, Express, Java, Spring Boot, Python, REST APIs</p>
          </div>
          <div className={styles.skillCategory}>
            <h3>Databases</h3>
            <p>MongoDB, MySQL, PostgreSQL, Firebase</p>
          </div>
          <div className={styles.skillCategory}>
            <h3>Tools & Others</h3>
            <p>Git, Docker, AWS, CI/CD, Agile, GraphQL</p>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.featured}>
        <h2>Featured Work</h2>
        <p>Check out some of my best projects below</p>
        <a href="#projects" className={styles.viewAllBtn}>View All Projects</a>
      </section>

      <section id="contact" className={styles.contact}>
        <h2>Get In Touch</h2>
        <p>Have a question or want to collaborate? I'd love to hear from you!</p>
        <a href="/contact" className={styles.contactBtn}>Send a Message</a>
      </section>
    </div>
  );
}
