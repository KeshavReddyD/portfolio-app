import styles from '../styles/projectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <div className={styles.card}>
      {project.image && (
        <div className={styles.imageContainer}>
          <img src={project.image} alt={project.title} />
        </div>
      )}
      <div className={styles.content}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.technologies && (
          <div className={styles.technologies}>
            {project.technologies.map((tech, idx) => (
              <span key={idx} className={styles.tech}>{tech}</span>
            ))}
          </div>
        )}
        <div className={styles.links}>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
              Live Demo
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
