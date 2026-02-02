
import React from 'react';
import { Project, SkillCategory, Achievement, Certification } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Network Intrusion Detection System (NIDS)",
    description: "Built a real-time anomaly detection system powered by Machine Learning to monitor network behavior and flag malicious activities.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    technologies: ["Python", "Scikit-Learn", "Machine Learning", "Pandas"],
    outcomes: [
      "Developed robust feature engineering pipelines to improve detection accuracy.",
      "Successfully reduced false positives through data preprocessing.",
      "Implemented end-to-end monitoring from training to deployment."
    ]
  },
  {
    title: "Lightweight System Monitoring Environment",
    description: "An automated health and DNS monitoring solution packaged within a minimal Alpine Linux container.",
    imageUrl: "https://images.unsplash.com/photo-1551808195-327c63c949ad?q=80&w=800&auto=format&fit=crop",
    technologies: ["Alpine Linux", "Bash Scripting", "Docker", "DNS Monitoring"],
    outcomes: [
      "Optimized for low-overhead environments, ideal for edge and embedded computing.",
      "Implemented efficient resource management scripts for production domains.",
      "Automated uptime checks and system health reporting."
    ]
  },
  {
    title: "Fruit Detection using ML and CV",
    description: "A computer vision system designed to identify and classify various fruits using deep learning models.",
    imageUrl: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=800&auto=format&fit=crop",
    technologies: ["Python", "OpenCV", "Convolutional Neural Networks", "Keras"],
    outcomes: [
      "Trained high-accuracy image classification models.",
      "Developed a vision-based pipeline for real-time fruit detection.",
      "Evaluated performance using industry-standard precision-recall metrics."
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["C", "Python", "Java", "Bash Scripting"]
  },
  {
    title: "AI/ML & CV",
    skills: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "Computer Vision", "Scikit-Learn"]
  },
  {
    title: "Tools & Platforms",
    skills: ["MLOps", "Power BI", "Tableau", "Git", "Docker"]
  },
  {
    title: "Operating Systems & DevOps",
    skills: ["Linux (Alpine/Ubuntu)", "Dockerized Environments", "System Optimization"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Two-time Campus Chess Champion",
    description: "Secured first place in consecutive college-level chess tournaments."
  },
  {
    title: "VTU South Zone Representative",
    description: "Represented the college team twice at the VTU South Zone Inter-Collegiate Chess Tournament."
  },
  {
    title: "Certified FIDE-rated Player",
    description: "Officially rated by the World Chess Federation (FIDE)."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Google AI Essentials",
    issuer: "Coursera"
  },
  {
    title: "Microsoft Learn",
    issuer: "Microsoft",
    badgeCount: "111 Skill Badges (AI, Data, Cloud, Development)"
  }
];

export const ICONS = {
  Github: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Cpu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
  ),
  Trophy: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
  )
};
