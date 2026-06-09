import { useState, useEffect } from 'react';
import { Menu, X, Download, Shield } from 'lucide-react';
import { Github, Linkedin } from './Icons';


interface NavbarProps {
  onPrint: () => void;
}

export default function Navbar({ onPrint }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Contact', id: 'contact' },
  ];

  // Handle header design switch on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section on scroll
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 no-print ${
      scrolled 
        ? 'backdrop-blur-md bg-slate-950/80 border-b border-cyan-500/20 py-3 shadow-lg shadow-cyan-500/5' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Console Prompt */}
          <div 
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <Shield className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-mono font-bold text-lg md:text-xl tracking-tight text-white flex items-center">
              M.SAHIL<span className="text-cyan-400 animate-pulse">_</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3 py-2 rounded-md font-mono text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-cyan-400 border-b-2 border-cyan-400 px-3 py-1'
                    : 'text-gray-400 hover:text-white hover:bg-slate-900/50'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* External & Action buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://github.com/sahilm2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com/in/mohammed-sahil-4861442a6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              onClick={onPrint}
              className="flex items-center space-x-2 bg-transparent hover:bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400 text-cyan-400 px-4 py-2 rounded font-mono text-xs font-semibold tracking-wider transition-all duration-300 shadow-sm hover:shadow-cyan-500/20 hover:scale-105"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onPrint}
              className="p-2 text-cyan-400 hover:bg-slate-900 rounded"
              title="Download Resume"
            >
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-900/50 focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 border-b border-cyan-500/20 bg-slate-950/95' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-md font-mono text-base font-medium transition-all duration-300 ${
                activeSection === link.id
                  ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                  : 'text-gray-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              &gt; {link.name}
            </button>
          ))}
          
          <div className="flex items-center space-x-6 px-4 pt-4 border-t border-slate-900">
            <a 
              href="https://github.com/sahilm2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400"
            >
              <Github className="w-5 h-5" />
              <span className="font-mono text-sm">GitHub</span>
            </a>
            <a 
              href="https://linkedin.com/in/mohammed-sahil-4861442a6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400"
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-mono text-sm">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
