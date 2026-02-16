'use client';

import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import styles from '../projects.module.css';

const sampleProjects = [
  {
    id: 1,
    title: 'Stock Trend Prediction Dashboard',
    description: 'Built predictive analytics platform using Python and TensorFlow to process 10 years of historical financial data across 100+ companies, implementing ML models for trend identification and stock movement forecasting. Developed Flask REST APIs to serve predictions to React frontend, creating interactive dashboards with real-time data visualization achieving 18% improved prediction accuracy over baseline models.',
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Flask', 'React', 'SQL'],
    link: '#',
    github: '#',
    featured: true
  },
  {
    id: 2,
    title: 'E-Commerce Microservices Platform',
    description: 'Architected cloud-native e-commerce platform using Java Spring Boot microservices with GraphQL APIs, implementing distributed caching and event-driven architecture for scalable order processing. Deployed containerized services using Docker and Kubernetes, implementing CI/CD pipelines with Jenkins for automated testing and zero-downtime deployments across staging and production environments.',
    technologies: ['Java', 'Spring Boot', 'React', 'GraphQL', 'Docker', 'Kubernetes', 'Jenkins'],
    link: '#',
    github: '#',
    featured: true
  }
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(sampleProjects);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Redirect to home page with anchor
    window.location.href = '/#projects';
  }, []);

  if (loading) return <div className={styles.container}><p>Loading...</p></div>;
  if (error) return <div className={styles.container}><p>Error: {error}</p></div>;

  return (
    <div className={styles.container}>
      <h1>My Projects</h1>
      <div className={styles.grid}>
        {projects.length > 0 ? (
          projects.map(project => (
            <ProjectCard key={project._id} project={project} />
          ))
        ) : (
          <p>No projects yet. Check back soon!</p>
        )}
      </div>
    </div>
  );
}
