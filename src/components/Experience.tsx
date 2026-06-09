import { Calendar, Briefcase, MapPin, Database, BarChart3, LineChart } from 'lucide-react';


export default function Experience() {
  const experiences = [
    {
      role: 'Data Science Intern',
      company: 'Oasis Infotech',
      location: 'Remote',
      period: 'Dec 2025 - Present',
      description: [
        {
          text: 'Engineered fault-tolerant Python data pipelines (Pandas, NumPy, Matplotlib) processing multi-source datasets with automated preprocessing.',
          icon: <Database className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
        },
        {
          text: 'Architected and deployed interactive BI dashboards in Tableau and Power BI for data-driven decision-making.',
          icon: <BarChart3 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
        },
        {
          text: 'Executed end-to-end ML experiments on real-world datasets applying model evaluation and performance tuning.',
          icon: <LineChart className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
        }
      ],
      active: true,
      tag: 'CURRENT_ENGAGEMENT'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-950 relative border-t border-slate-900">
      {/* Glow effect background */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <div className="font-mono text-cyan-400 text-sm tracking-widest uppercase">
            [ RUNTIME_HISTORY // SYSTEM_LOG ]
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Professional Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto md:mx-0 rounded-full"></div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-10">
              
              {/* Timeline dot */}
              <span className={`absolute -left-[9px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border bg-slate-950 ${
                exp.active 
                  ? 'border-cyan-400 shadow-neon-cyan shadow-sm animate-pulse' 
                  : 'border-slate-800'
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${exp.active ? 'bg-cyan-400' : 'bg-slate-700'}`}></span>
              </span>

              {/* Exp Content Card */}
              <div className="bg-slate-900/30 border border-slate-850 hover:border-cyan-500/20 rounded-lg p-6 md:p-8 transition-all duration-300 relative group">
                
                {/* Micro corner highlight */}
                <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none rounded-tr-lg">
                  <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-500"></div>
                  <div className="absolute top-0 right-0 w-8 h-px bg-cyan-500/30 rotate-45 transform translate-x-2 translate-y-1"></div>
                </div>

                {/* Meta details header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded">
                      {exp.tag}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white mt-3">
                      {exp.role}
                    </h3>
                    <p className="text-slate-300 font-medium text-base mt-1 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-slate-500" />
                      <span>{exp.company}</span>
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-start md:items-end space-y-2 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded border border-slate-800">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Job Bullet Points */}
                <ul className="space-y-4 text-left">
                  {exp.description.map((bullet, bIdx) => (
                    <li 
                      key={bIdx} 
                      className="flex items-start gap-3 text-slate-300 leading-relaxed text-sm md:text-base group/bullet"
                    >
                      {bullet.icon}
                      <span className="group-hover/bullet:text-slate-200 transition-colors duration-200">
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Footer Graphic */}
                <div className="mt-8 border-t border-slate-900/60 pt-4 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>SYSTEM // ONLINE</span>
                  <span>OASIS_NODE_0</span>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
