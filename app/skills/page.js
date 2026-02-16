'use client';

import { useEffect, useState } from 'react';
import SkillCard from '../components/SkillCard';
import styles from '../skills.module.css';

const sampleSkills = [
  { id: 1, name: 'Languages', level: 'Java, Python, JavaScript, TypeScript, SQL, HTML/CSS' },
  { id: 2, name: 'Backend & Frameworks', level: 'Spring Boot, Spring Webflux, Node.js, Express.js, REST APIs, GraphQL' },
  { id: 3, name: 'Frontend', level: 'React.js, Next.js, Redux, Tailwind CSS, Responsive Design' },
  { id: 4, name: 'AI/ML & LLM', level: 'LangChain, LangGraph, RAG, Prompt Engineering, TensorFlow, OpenAI' },
  { id: 5, name: 'DevOps & Cloud', level: 'AWS, Azure, Docker, Kubernetes, Jenkins, CI/CD Pipelines' },
  { id: 6, name: 'Testing & Tools', level: 'Cypress, Playwright, Git, GitHub, Agile/Scrum' },
];

export default function SkillsPage() {
  const [skills, setSkills] = useState(sampleSkills);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Redirect to home page with anchor
    window.location.href = '/#skills';
  }, []);
      } catch (err) {
        console.log('Using sample skills');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) return <div className={styles.container}><p>Loading...</p></div>;
  if (error) return <div className={styles.container}><p>Error: {error}</p></div>;

  return (
    <div className={styles.container}>
      <h1>My Skills</h1>
      <div className={styles.grid}>
        {skills.length > 0 ? (
          skills.map(skill => (
            <SkillCard key={skill._id || skill.id} skill={skill} />
          ))
        ) : (
          <p>No skills added yet. Check back soon!</p>
        )}
      </div>
    </div>
  );
}
