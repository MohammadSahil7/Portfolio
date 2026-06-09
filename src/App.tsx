import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { Mail, Phone, MapPin, Shield } from 'lucide-react';
import { Github, Linkedin } from './components/Icons';


export default function App() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* ----------------- CYBERPUNK VIEW (SCREEN) ----------------- */}
      <div className="no-print">
        {/* Navigation */}
        <Navbar onPrint={handlePrint} />

        {/* Hero Section */}
        <Hero />

        {/* Skills Section */}
        <Skills />

        {/* Experience Section */}
        <Experience />

        {/* Projects Section */}
        <Projects />

        {/* Certifications Section */}
        <Certifications />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <footer className="bg-slate-950 border-t border-slate-900/80 py-8 text-center font-mono text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} MOHAMMED SAHIL. ALL PROTOCOLS RESERVED.</p>
            <div className="flex items-center space-x-2 text-cyan-500/60">
              <Shield className="w-4 h-4" />
              <span>SECURE_NODE_OK</span>
            </div>
          </div>
        </footer>
      </div>


      {/* ----------------- PRINTER-FRIENDLY VIEW (PRINT) ----------------- */}
      <div className="print-only hidden cv-container">
        
        {/* CV Header */}
        <div className="cv-header text-center pb-4 mb-6">
          <h1 className="text-2xl font-bold text-black m-0 tracking-tight">MOHAMMED SAHIL</h1>
          <p className="text-sm font-semibold text-gray-700 m-1">
            Software Engineer | Systems & Network Security | AI & Automation
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-3 text-gray-650 font-medium">
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> mohammedsahil58012@gmail.com
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> +91 9036668911
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Karnataka, India
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-1 text-gray-650 font-medium">
            <span className="flex items-center gap-1">
              <Github className="w-3.5 h-3.5" /> github.com/sahilm2
            </span>
            <span className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" /> linkedin.com/in/mohammed-sahil-4861442a6
            </span>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="cv-section">
          <h2 className="cv-section-title">Professional Summary</h2>
          <p className="text-sm text-gray-800 m-0 leading-relaxed text-justify">
            Systems-focused Software Engineer with expertise in Python, low-level C programming, and network security mechanisms. Handled high-throughput socket diagnostics and deep packet inspection (DPI) architectures using NFStream. Deployed robust, self-healing automation systems leveraging Model Context Protocol (MCP) AI agents to map real-time networking analytics into actionable diagnostics.
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="cv-section">
          <h2 className="cv-section-title">Technical Expertise</h2>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
            <div>
              <strong>Languages & Scripting:</strong> Python, C, Java, JavaScript, SQL, Bash<br />
              <strong>Networking & Security:</strong> TCP/IP, Routing & Switching, Firewalls, IPS/IDS, VPN, TLS/IPsec, DPI, pcap, SSH, gNMI
            </div>
            <div>
              <strong>Frameworks & Tools:</strong> NFStream, Cython, NetClaw, React.js, Node.js, Pandas, NumPy, Matplotlib, Tableau, Power BI<br />
              <strong>AI/ML & Practices:</strong> Machine Learning, Deep Learning, LLM Agents, Model Context Protocol (MCP), OOP, SDLC, Agile, Stress/Unit Testing
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="cv-section">
          <h2 className="cv-section-title">Professional Experience</h2>
          <div className="cv-timeline-item">
            <div className="flex justify-between font-bold text-sm text-black">
              <span>Data Science Intern</span>
              <span>Dec 2025 - Present</span>
            </div>
            <div className="flex justify-between text-xs text-gray-600 italic mb-2">
              <span>Oasis Infotech (Remote)</span>
              <span>Karnataka, India</span>
            </div>
            <ul className="list-disc pl-5 text-sm text-gray-850 space-y-1 mt-1 text-left">
              <li>Engineered fault-tolerant Python data pipelines (Pandas, NumPy, Matplotlib) processing multi-source datasets with automated preprocessing.</li>
              <li>Architected and deployed interactive BI dashboards in Tableau and Power BI for data-driven decision-making.</li>
              <li>Executed end-to-end ML experiments on real-world datasets applying model evaluation and performance tuning.</li>
            </ul>
          </div>
        </div>

        {/* Academic History */}
        <div className="cv-section">
          <h2 className="cv-section-title">Education</h2>
          <div className="flex justify-between font-bold text-sm text-black">
            <span>B.Tech in Computer Science and Engineering</span>
            <span>2023 - 2027</span>
          </div>
          <div className="flex justify-between text-xs text-gray-650 italic mb-1">
            <span>Shetty Institute of Technology</span>
            <span>Gulbarga, Karnataka</span>
          </div>
          <p className="text-sm text-gray-800 m-0">
            Relevant coursework: Advanced Computer Networks, Low-Level Systems, Cryptography, Database Management.
          </p>
        </div>

        {/* Key Projects */}
        <div className="cv-section">
          <h2 className="cv-section-title">Key Projects</h2>
          
          <div className="mb-3">
            <div className="flex justify-between font-bold text-sm text-black">
              <span>Automated Deep Packet Inspection & AI Traffic Framework</span>
              <span>Python, C, TCP/IP, ML, Cython</span>
            </div>
            <p className="text-sm text-gray-800 m-0 leading-relaxed text-justify">
              Architected a high-performance network monitoring system integrating NFStream to capture/decode live pcap streams, bypassing Linux socket overhead via Cython bindings. Decoded L2-L7 headers for stateful tracking and fused DPI with ML pipelines for real-time volumetric anomaly detection. Designed stress tests for packet parsing velocity.
            </p>
          </div>

          <div>
            <div className="flex justify-between font-bold text-sm text-black">
              <span>AI-Driven Network Automation Agent Framework</span>
              <span>LLM Agents, MCP, NetClaw, gNMI/SSH</span>
            </div>
            <p className="text-sm text-gray-800 m-0 leading-relaxed text-justify">
              Developed an intelligent automation control plane using NetClaw to stream real-time telemetry analytics via SSH/gNMI. Integrated AI agents via Model Context Protocol (MCP) to translate natural language diagnostic requests into precise troubleshooting workflows. Engineered OOP state-rollback execution loops for zero infrastructure downtime.
            </p>
          </div>
        </div>

        {/* Certifications */}
        <div className="cv-section">
          <h2 className="cv-section-title">Certifications</h2>
          <ul className="list-disc pl-5 text-sm text-gray-800 space-y-1 text-left">
            <li><strong>Software Engineering Job Simulation</strong> – JPMorgan Chase & Co. via Forage (Kafka, H2, REST APIs)</li>
            <li><strong>Career Essentials in Generative AI</strong> – Microsoft & LinkedIn (Prompt Engineering, LLMs)</li>
            <li><strong>Web Development</strong> – Simplilearn (Full-stack fundamentals, React.js, Node.js)</li>
          </ul>
        </div>

      </div>

    </div>
  );
}
