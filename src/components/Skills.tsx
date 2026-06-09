import { Code, Network, Cpu, Brain, GitBranch } from 'lucide-react';


export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Scripting',
      icon: <Code className="w-6 h-6 text-cyan-400" />,
      glowColor: 'hover:border-cyan-500/50 hover:shadow-neon-cyan',
      skills: [
        { name: 'Python', detail: 'Advanced / Asyncio' },
        { name: 'C', detail: 'Low-Level Optimization' },
        { name: 'Java', detail: 'Enterprise Systems' },
        { name: 'JavaScript', detail: 'ES6+ / Front-End' },
        { name: 'SQL', detail: 'Relational DBs' },
        { name: 'Bash', detail: 'Shell Automation' }
      ]
    },
    {
      title: 'Networking & Security',
      icon: <Network className="w-6 h-6 text-emerald-400" />,
      glowColor: 'hover:border-emerald-500/50 hover:shadow-neon-green',
      skills: [
        { name: 'TCP/IP Stack', detail: 'L2-L7 Anatomy' },
        { name: 'Routing & Switching', detail: 'Control/Data Planes' },
        { name: 'Firewalls & VPNs', detail: 'Network Segmenting' },
        { name: 'IPS / IDS', detail: 'Intrusion Detection' },
        { name: 'TLS & IPsec', detail: 'Cryptographic Protocols' },
        { name: 'DPI & pcap Analysis', detail: 'Packet Inspections' },
        { name: 'SSH & gNMI', detail: 'Telemetry Streaming' }
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      glowColor: 'hover:border-cyan-500/50 hover:shadow-neon-cyan',
      skills: [
        { name: 'NFStream', detail: 'Stateful Flow Decoding' },
        { name: 'Cython', detail: 'C-Bindings compiling' },
        { name: 'NetClaw', detail: 'Automation Control' },
        { name: 'React.js', detail: 'Modern Front-End' },
        { name: 'Node.js', detail: 'Async Backend' },
        { name: 'Pandas & NumPy', detail: 'Data Manipulation' },
        { name: 'Tableau & Power BI', detail: 'BI & Dashboarding' }
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain className="w-6 h-6 text-emerald-400" />,
      glowColor: 'hover:border-emerald-500/50 hover:shadow-neon-green',
      skills: [
        { name: 'Machine Learning', detail: 'Volumetric Detection' },
        { name: 'Deep Learning', detail: 'Neural Networks' },
        { name: 'LLM Agents', detail: 'Intelligent Control' },
        { name: 'Model Context Protocol', detail: 'MCP Client/Servers' },
        { name: 'AI-driven Automation', detail: 'Self-Healing Workflows' }
      ]
    },
    {
      title: 'Engineering Practices',
      icon: <GitBranch className="w-6 h-6 text-cyan-400" />,
      glowColor: 'hover:border-cyan-500/50 hover:shadow-neon-cyan',
      skills: [
        { name: 'OOP', detail: 'System Architecture' },
        { name: 'SDLC & Agile', detail: 'Lifecycle Executions' },
        { name: 'Unit & Stress Testing', detail: 'Parsing Velocity' },
        { name: 'Code Reviews', detail: 'Quality Assurance' },
        { name: 'Design Thinking', detail: 'User-Centric Architecture' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950 relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <div className="font-mono text-cyan-400 text-sm tracking-widest uppercase">
            [ SECURE_CORE // ENGINE_CAPABILITIES ]
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Technical Stack & Expertise
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Grid of Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-slate-900/40 border border-slate-800/80 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 ${category.glowColor} ${
                index === 3 || index === 4 ? 'lg:col-span-1 md:col-span-2 lg:md:col-span-1' : ''
              }`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-slate-950/80 border border-slate-800 rounded">
                    {category.icon}
                  </div>
                  <h3 className="font-mono text-base font-bold text-white tracking-tight uppercase">
                    {category.title}
                  </h3>
                </div>

                {/* Skill List */}
                <div className="space-y-4">
                  {category.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="group/skill flex flex-col text-left border-l-2 border-slate-800 hover:border-cyan-400 pl-3 transition-colors duration-300"
                    >
                      <span className="text-sm font-semibold text-slate-200 group-hover/skill:text-cyan-400 transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {skill.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Card Footer Graphic */}
              <div className="mt-6 border-t border-slate-900 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-600 uppercase">
                <span>MODULE // OK</span>
                <span>0x0{index + 1}Ff</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
