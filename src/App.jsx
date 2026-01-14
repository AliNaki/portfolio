import React from 'react';
import NavBar from './components/NavBar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Footer from './components/Footer';

function App() {
    return (
        <div className="app">
            <NavBar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Footer />
        </div>
    )
}

export default App;
