import React, { useState } from 'react';
import { FaPython, FaDatabase, FaCode, FaTools } from 'react-icons/fa';
import { SiFlask, SiPandas, SiNumpy, SiScikitlearn, SiCplusplus, SiGit } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, scaleIn } from '../styles/animations';
import './Skills.css';

const Skills = () => {
    const [activeTab, setActiveTab] = useState('skills');

    const skills = [
        { name: 'Python', icon: <FaPython /> },
        { name: 'Flask', icon: <SiFlask /> },
        { name: 'Pandas', icon: <SiPandas /> },
        { name: 'NumPy', icon: <SiNumpy /> },
        { name: 'Scikit-Learn', icon: <SiScikitlearn /> },
        { name: 'C++', icon: <SiCplusplus /> },
        { name: 'SQL', icon: <FaDatabase /> },
        { name: 'Git', icon: <SiGit /> },
    ];

    const education = [
        { year: 'Aug 2020 - Jun 2024', degree: 'B.Tech in Computer Science', school: 'Lovely Professional University, Punjab' },
        { year: 'Certifications', degree: 'Gen AI & LLM', school: 'Google Cloud Skill Boost' },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <div className="skills-toggle">
                    <button
                        className={`toggle-btn ${activeTab === 'skills' ? 'active' : ''}`}
                        onClick={() => setActiveTab('skills')}
                    >
                        Professional Skills
                    </button>
                    <button
                        className={`toggle-btn ${activeTab === 'education' ? 'active' : ''}`}
                        onClick={() => setActiveTab('education')}
                    >
                        Education
                    </button>
                </div>

                <motion.div
                    className="skills-content"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    key={activeTab} // To re-trigger anims on tab change
                >
                    {activeTab === 'skills' ? (
                        <motion.div className="skills-grid" variants={staggerContainer}>
                            {skills.map((skill) => (
                                <motion.div
                                    key={skill.name}
                                    className="skill-card"
                                    variants={scaleIn}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="skill-icon">{skill.icon}</div>
                                    <span className="skill-name">{skill.name}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div className="education-list" variants={staggerContainer}>
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    className="edu-card"
                                    variants={fadeInUp}
                                >
                                    <span className="edu-year">{edu.year}</span>
                                    <h3 className="edu-degree">{edu.degree}</h3>
                                    <p className="edu-school">{edu.school}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
