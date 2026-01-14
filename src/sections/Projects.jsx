import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../styles/animations';
import projectSentiment from '../assets/project_sentiment.png';
import projectDiabetes from '../assets/project_diabetes.png';
import projectScraping from '../assets/project_scraping.png';
import './Projects.css';

const Projects = () => {
    const projects = [
        { title: 'Sentiment Analysis', category: 'ML & NLP', image: projectSentiment },
        { title: 'Diabetes Prediction', category: 'Machine Learning', image: projectDiabetes },
        { title: 'Web Scraping', category: 'Python Scripting', image: projectScraping },
        { title: 'Conference Paper', category: 'Publication', image: '' },
    ];
    return (
        <section id="projects" className="projects-section">
            <motion.div
                className="container"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
            >
                <motion.h2 variants={fadeInUp} className="section-title">PROJECTS</motion.h2>

                <motion.div className="projects-grid" variants={staggerContainer}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card"
                            variants={fadeInUp}
                            style={{ backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        >
                            <div className="project-preview">
                                {/* Placeholder for project image */}
                                <div className="preview-overlay">
                                    <h3>{project.title}</h3>
                                    <span>{project.category}</span>
                                    <button className="view-btn">View Case</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Projects;
