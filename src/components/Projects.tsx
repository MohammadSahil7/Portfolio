import { useState, useEffect } from 'react';
import { ExternalLink, Terminal } from 'lucide-react';
import { Github } from './Icons';


interface Project {
  title: string;
  category: string;
  tech: string[];
  description: string;
  github: string;
  live: string;
  telemetryLogs: string[];
}

export default function Projects() {
  const projectsData: Project[] = [
    {
      title: 'Automated Deep Packet Inspection & AI Traffic Framework',
      category: 'Systems & Network Security',
      tech: ['Python', 'C', 'TCP/IP', 'ML', 'IPS/IDS', 'NFStream', 'Cython'],
      description: 'Architected a high-performance network monitoring system integrating NFStream to capture and decode live pcap streams, bypassing Linux socket overhead via compiled Cython bindings. Decoded L2-L7 headers for stateful tracking and fused DPI with ML pipelines for real-time volumetric anomaly detection. Designed stress tests for packet parsing velocity.',
      github: 'https://github.com/sahilm2/dpi-traffic-framework',
      live: '#',
      telemetryLogs: [
        '[SYSTEM] initializing socket listener...',
        '[KERNEL] bypassing socket overhead via Cython bindings [OK]',
        '[NFSTREAM] stateful tracking initiated for L2-L7 headers',
        '[METRIC] packet parsing velocity: 4.86M pps (Stress test pass)',
        '[ML] fusing DPI features into volumetric classification pipeline',
        '[IDS] status: ACTIVE // zero volumetric anomaly detected',
        '[PACKET_LOG] 0x7ffd58 - TCP 192.168.1.10:443 -> 10.0.0.5:50410 [ESTABLISHED]'
      ]
    },
    {
      title: 'AI-Driven Network Automation Agent Framework',
      category: 'AI & Network Automation',
      tech: ['LLM Agents', 'MCP', 'Cisco Routing', 'NetClaw', 'Python', 'gNMI/SSH'],
      description: 'Developed an intelligent automation control plane using NetClaw to stream real-time telemetry analytics via SSH/gNMI. Integrated AI agents via Model Context Protocol (MCP) to translate natural language diagnostic requests into precise troubleshooting workflows. Engineered OOP state-rollback execution loops for zero infrastructure downtime.',
      github: 'https://github.com/sahilm2/net-mcp-agent',
      live: '#',
      telemetryLogs: [
        '[MCP] establishing AI control plane handshake...',
        '[NETCLAW] telemetry stream open via gNMI socket [OK]',
        '[AGENT] received input: "verify packet drops on vlan 10"',
        '[LLM] translating natural language to cisco configuration commands...',
        '[ENGINE] compiling troubleshooting state machine workflows',
        '[VERIFY] OOP state-rollback loop test passed [SAFE_EXEC]',
        '[SYSTEM] transaction committed // zero infrastructure downtime'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <div className="font-mono text-cyan-400 text-sm tracking-widest uppercase">
            [ COMPILED_ASSETS // PORTFOLIO_REPOS ]
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Core Projects & Research
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}

// Subcomponent for interactive project card to handle telemetry scrolling state locally
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [logIndex, setLogIndex] = useState<number>(2);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Cycle telemetry logs on hover to simulate active monitoring stream
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % project.telemetryLogs.length);
    }, 1200);

    return () => clearInterval(interval);
  }, [isHovered, project.telemetryLogs.length]);

  return (
    <div
      className="bg-slate-900/20 hover:bg-slate-900/40 border border-slate-850 hover:border-cyan-500/30 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-500 group shadow-lg hover:shadow-cyan-500/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setLogIndex(2); // reset to show static lines
      }}
    >
      <div className="p-6 md:p-8 space-y-6">
        {/* Category & Links */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded">
            {project.category}
          </span>
          <div className="flex items-center space-x-3 text-slate-400">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors duration-200"
              title="View Repository"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={project.live}
              className="hover:text-cyan-400 transition-colors duration-200"
              title="Live Demo"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Project Header */}
        <div className="space-y-2 text-left">
          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech.map((t, tIdx) => (
              <span
                key={tIdx}
                className="font-mono text-[10px] md:text-xs text-slate-400 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Project Description */}
        <p className="text-sm md:text-base text-slate-300 text-left leading-relaxed">
          {project.description}
        </p>

        {/* Simulated Telemetry Terminal Card */}
        <div className="bg-slate-950 border border-slate-800 rounded p-4 font-mono text-left relative overflow-hidden transition-all duration-300 group-hover:border-cyan-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 border-b border-slate-900 pb-2 mb-2.5">
            <span className="flex items-center space-x-1.5">
              <Terminal className="w-3 h-3 text-cyan-400" />
              <span>ACTIVE_TELEMETRY</span>
            </span>
            <span className="flex items-center text-emerald-400 animate-pulse text-[9px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 inline-block"></span>
              STREAMING
            </span>
          </div>

          {/* Active rolling log window */}
          <div className="space-y-1.5 text-[11px] leading-relaxed">
            {project.telemetryLogs.slice(0, logIndex + 1).map((log, lIdx) => (
              <div 
                key={lIdx} 
                className={`truncate ${
                  log.includes('[OK]') || log.includes('[SAFE_EXEC]')
                    ? 'text-emerald-400'
                    : log.includes('error') || log.includes('[METRIC]')
                    ? 'text-yellow-400'
                    : 'text-slate-400'
                }`}
              >
                &gt; {log}
              </div>
            ))}
            {/* Blinking CLI cursor */}
            <div className="text-cyan-400 font-bold inline-block animate-pulse">&gt; _</div>
          </div>
        </div>
      </div>

      {/* Card Base Panel Graphic */}
      <div className="bg-slate-900/60 border-t border-slate-900 py-3 px-6 md:px-8 flex items-center justify-between font-mono text-[10px] text-slate-500">
        <span>SECURITY_LEVEL: HIGH</span>
        <span>INDEX // {index + 1}</span>
      </div>
    </div>
  );
}
