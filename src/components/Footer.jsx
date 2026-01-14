import React from 'react';
import './Footer.css';
import { FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer id="contact" className="site-footer">
            <div className="container footer-content">
                <div className="footer-info">
                    <h2>A<span className="accent">N</span></h2>
                    <p>Let's work together to create something beautiful.</p>
                    <div className="contact-details">
                        <div className="contact-item">
                            <FaEnvelope /> alinak418@gmail.com
                        </div>
                        <div className="contact-item">
                            <FaPhone /> +91 9838707544
                        </div>
                        <div className="contact-item">
                            Noida, Delhi NCR
                        </div>
                    </div>
                </div>

                <div className="footer-form">
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <textarea placeholder="Message" rows="4"></textarea>
                    <button type="submit">Send Message</button>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Ali Naki. All Rights Reserved.</p>
            </div>
        </footer >
    );
};

export default Footer;
