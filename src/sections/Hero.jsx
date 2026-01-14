import React from 'react';
import { FaFacebookF, FaDribbble, FaLinkedinIn, FaBehance, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../styles/animations';
import heroAvatar from '../assets/hero_avatar.png';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <motion.div
                className="container hero-container"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >

                <div className="hero-content">
                    <motion.h2 variants={fadeInUp} className="hero-subtitle">HELLO, I'M</motion.h2>
                    <motion.h1 variants={fadeInUp} className="hero-title">ALI NAKI</motion.h1>
                    <motion.h3 variants={fadeInUp} className="hero-role">B.Tech Graduate & Developer</motion.h3>

                    <motion.div variants={fadeInUp} className="hero-actions">
                        <button className="hire-btn">Connect <FaPaperPlane className="icon" /></button>
                        <div className="social-links">
                            <a href="#"><FaFacebookF /></a>
                            <a href="#"><FaDribbble /></a>
                            <a href="#"><FaLinkedinIn /></a>
                            <a href="#"><FaBehance /></a>
                        </div>
                    </motion.div>
                </div>

                <motion.div variants={fadeInUp} className="hero-visuals">
                    <div className="glow-circle"></div>
                    <img src={heroAvatar} alt="Ali Naki" className="hero-image" />
                </motion.div>

                {/* Ghost Text Background */}
                <div className="ghost-text product">PRODUCT</div>
                <div className="ghost-text designer">DESIGNER</div>
            </motion.div>
        </section>
    );
};

export default Hero;
