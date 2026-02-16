import styles from '../styles/skillCard.module.css';

export default function SkillCard({ skill }) {
  // Handle both formats: new format (name/level) and old format (category/proficiency/skills)
  const displayName = skill.name || skill.category;
  const displayLevel = skill.level || skill.proficiency;
  const skillsList = skill.skills || [];

  return (
    <div className={styles.card}>
      <h3>{displayName}</h3>
      {displayLevel && <p className={styles.proficiency}>{displayLevel}</p>}
      {skillsList.length > 0 && (
        <div className={styles.skills}>
          {skillsList.map((s, idx) => (
            <span key={idx} className={styles.skill}>{s}</span>
          ))}
        </div>
      )}
    </div>
  );
}
