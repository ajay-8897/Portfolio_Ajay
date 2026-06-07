import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  const themeIcon = useMemo(() => (theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />), [theme]);

  useEffect(() => {
    const stored = window.localStorage.getItem('portfolio-theme');
    const initial = stored || 'dark';
    setTheme(initial);
    document.documentElement.classList.toggle('light', initial === 'light');
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    window.localStorage.setItem('portfolio-theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  const handleMenu = () => setMobileOpen((value) => !value);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background text-slate-100">
      <Navbar
        sections={sections}
        activeSection={activeSection}
        themeIcon={themeIcon}
        toggleTheme={toggleTheme}
        mobileOpen={mobileOpen}
        onMenuClick={handleMenu}
      />
      <main className="relative w-full overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-80 sm:h-96 lg:h-[420px] bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_24%),_radial-gradient(circle_at_70%_20%,_rgba(129,140,248,0.16),_transparent_18%)] blur-3xl opacity-80" />
        <div className="absolute inset-x-0 top-0 h-80 sm:h-96 lg:h-[420px] bg-[linear-gradient(180deg,_rgba(15,23,42,0.98)_0%,_transparent_80%)]" />
        <div className="relative w-full">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
