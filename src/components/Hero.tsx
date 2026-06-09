import { Terminal, ArrowRight } from 'lucide-react';


export default function Hero() {
  const systemMetrics = [
    { label: 'SECURE_STATUS', val: 'ENCRYPTED', color: 'text-emerald-400' },
    { label: 'ACTIVE_SOCKETS', val: 'TCP/IP v4/v6', color: 'text-cyan-400' },
    { label: 'AUTOMATION_AGENT', val: 'MODEL CONTEXT PROTOCOL (MCP)', color: 'text-cyan-400' },
    { label: 'SYSTEM_UPTIME', val: '24:00:00 [STABLE]', color: 'text-emerald-400' },
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern bg-[size:40px_40px]"
    >
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Title & Bio */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1.5 rounded-full text-xs font-mono text-cyan-400">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>SYSTEMS_ENGINEER_ACTIVE</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  Mohammed
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 text-glow-cyan">
                  Sahil
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 font-mono tracking-tight flex flex-wrap items-center gap-2 mt-4">
                <span>Software Engineer</span>
                <span className="text-cyan-500">|</span>
                <span>TCP/IP & Network Security</span>
                <span className="text-cyan-500">|</span>
                <span>AI & Automation</span>
              </p>
            </div>

            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              Specializing in <strong className="text-cyan-400 font-semibold font-mono">Python</strong>, 
              systems programming, and deep network mechanics. Expert in architecting high-performance packet analysis networks, 
              evading socket overhead via compiled <strong className="text-cyan-400 font-semibold font-mono">C/Cython</strong> bindings, and deploying intelligent, self-healing <strong className="text-emerald-400 font-semibold font-mono">AI automation pipelines</strong> via Model Context Protocol (MCP).
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded tracking-wide transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
              >
                <span>INSPECT PROJECTS</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center space-x-2 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white px-6 py-3 rounded font-mono tracking-wide transition-all duration-300"
              >
                <span>INITIALIZE_CONTACT</span>
              </button>
            </div>
          </div>

          {/* Cyber Terminal Dashboard Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-5 font-mono shadow-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-500">
              {/* Scanline element */}
              <div className="absolute inset-0 scanline pointer-events-none opacity-40"></div>
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/70 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block"></span>
                </div>
                <div className="text-xs text-slate-500 flex items-center space-x-1">
                  <Terminal className="w-3 h-3 text-cyan-400" />
                  <span>bash - sahil@net-node-01</span>
                </div>
              </div>

              {/* Terminal Logs & System Info */}
              <div className="text-left space-y-4 text-xs md:text-sm">
                <div>
                  <span className="text-slate-500">sahil@net-node-01:~$</span> <span className="text-white">init_system_status.sh</span>
                  <p className="text-cyan-400 mt-1">&gt; Initializing socket telemetry diagnostics...</p>
                </div>

                <div className="space-y-1.5 border-y border-slate-900 py-3 bg-slate-900/20 px-2 rounded">
                  {systemMetrics.map((metric, i) => (
                    <div key={i} className="flex justify-between">
                      <span className="text-slate-400">{metric.label}:</span>
                      <span className={`${metric.color} font-bold`}>{metric.val}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <p className="text-slate-500">// Loaded modules & frameworks:</p>
                  <p className="text-slate-300">
                    <span className="text-emerald-400">NFStream</span>, 
                    <span className="text-cyan-400"> NetClaw</span>, 
                    <span className="text-white"> Cython</span>, 
                    <span className="text-purple-400"> LLM Agents</span>, 
                    <span className="text-yellow-400"> Python.asyncio</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-900/60 flex items-center justify-between">
                  <span className="text-slate-500">diag_stream.sock [OK]</span>
                  <span className="text-emerald-400 animate-pulse flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block mr-1"></span>
                    LISTENING
                  </span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
