'use client';

import { useEffect } from 'react';
import styles from './about.module.css';

export default function AboutPage() {
  useEffect(() => {
    // Redirect to home page with anchor
    window.location.href = '/#about';
  }, []);

  return (
    <div className={styles.container}>
      <h1>About Me</h1>
      <div className={styles.aboutContent}>
        <p>
          Software Engineer with 2+ years of experience in full-stack development, cloud-native architectures, and AI-driven applications. 
          Proficient in Java, Spring Boot, React.js, Node.js, and Python with expertise in microservices, REST APIs, GraphQL, and CI/CD pipelines.
        </p>
        <p>
          Experienced in Machine Learning and NLP, including LangChain, RAG, prompt engineering, and LLM-based applications. 
          Strong in agile methodologies, technical documentation, and collaborative problem-solving across distributed systems.
        </p>
      </div>
    </div>
  );
}
