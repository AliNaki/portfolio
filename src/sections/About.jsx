import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container about-container">
                <h2 className="section-title">ABOUT ME</h2>

                <p className="about-text">
                    I'm Ali Naki, a passionate B.Tech graduate and creative developer.
                    I specialize in building modern web applications, combining technical
                    expertise with a keen eye for design. Always eager to learn and innovate.
                </p>

                {/* Ghost Text */}
                <div className="ghost-text about-ghost">ABOUT</div>
            </div>
        </section>
    );
};

export default About;
