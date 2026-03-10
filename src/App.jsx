import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import IoT from './components/IoT';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ background: '#0A0800' }}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <IoT />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
