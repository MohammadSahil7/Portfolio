import { Award, GraduationCap, Calendar, Landmark, CheckCircle, BookOpen } from 'lucide-react';


export default function Certifications() {
  const certifications = [
    {
      title: 'Software Engineering Job Simulation',
      issuer: 'JPMorgan Chase & Co. via Forage',
      tech: ['Kafka', 'H2 Database', 'REST APIs', 'Spring Boot'],
      detail: 'Completed simulated engineering tasks detailing stream data manipulation and secure enterprise REST interfaces.'
    },
    {
      title: 'Career Essentials in Generative AI',
      issuer: 'Microsoft & LinkedIn',
      tech: ['Prompt Engineering', 'Large Language Models', 'AI Ethics'],
      detail: 'Core fundamentals focusing on orchestrating prompts, LLM parameters, and deployment considerations for automated models.'
    },
    {
      title: 'Web Development',
      issuer: 'Simplilearn',
      tech: ['Full-stack Fundamentals', 'React.js', 'Node.js', 'MongoDB'],
      detail: 'Intensive baseline training covering modern front-end UI structures, event loops, and relational/non-relational database design.'
    }
  ];

  const education = {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Shetty Institute of Technology',
    period: '2023 - 2027',
    location: 'Gulbarga, Karnataka',
    details: [
      'Focusing on Algorithms, Systems Programming, Computer Networks, and Cryptography.',
      'Maintaining a strong academic foundation with practical project execution in compiler interfaces, network structures, and automation agents.'
    ]
  };

  return (
    <section id="certifications" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <div className="font-mono text-cyan-400 text-sm tracking-widest uppercase">
            [ CERT_AUTH // EDUCATION_NODES ]
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Certifications & Education
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto md:mx-0 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Certifications Grid (Left Side) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold font-mono text-white flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>LICENSES_AND_CERTIFICATIONS</span>
            </h3>
            
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-900/20 border border-slate-850 hover:border-cyan-500/20 rounded-lg p-5 flex flex-col md:flex-row gap-4 items-start transition-all duration-300 group text-left"
                >
                  <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  
                  <div className="space-y-2 w-full">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors duration-200">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-mono text-slate-400">
                        {cert.issuer}
                      </p>
                    </div>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      {cert.detail}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.tech.map((t, tIdx) => (
                        <span 
                          key={tIdx}
                          className="font-mono text-[9px] text-slate-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-850"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Block (Right Side) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold font-mono text-white flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
              <span>ACADEMIC_DECREES</span>
            </h3>
            
            <div className="bg-slate-900/30 border border-slate-850 hover:border-emerald-500/20 rounded-lg p-6 md:p-8 space-y-6 text-left relative overflow-hidden group transition-all duration-300">
              
              {/* Micro Corner Graphic */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none rounded-tr-lg">
                <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500"></div>
                <div className="absolute top-0 right-0 w-8 h-px bg-emerald-500/30 rotate-45 transform translate-x-2 translate-y-1"></div>
              </div>

              {/* Institution Title */}
              <div className="space-y-3">
                <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded">
                  UNDERGRADUATE_NODE
                </span>
                <h4 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-200">
                  {education.degree}
                </h4>
                <p className="text-slate-300 font-medium text-sm flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-slate-500" />
                  <span>{education.institution}</span>
                </p>
              </div>

              {/* Metadata Time & Location */}
              <div className="grid grid-cols-2 gap-4 font-mono text-xs text-slate-400 border-y border-slate-900/80 py-4 bg-slate-900/10 px-2 rounded">
                <div className="space-y-1">
                  <span className="text-slate-500 block">TIMELINE:</span>
                  <span className="flex items-center gap-1 text-slate-300 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {education.period}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 block">LOCATION:</span>
                  <span className="text-slate-300 font-semibold block">
                    {education.location}
                  </span>
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="space-y-3">
                <p className="text-xs font-mono text-slate-500 uppercase flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Curriculum Highlights:</span>
                </p>
                <ul className="space-y-2.5 text-xs md:text-sm text-slate-300">
                  {education.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-emerald-400 font-bold font-mono mt-0.5">&gt;</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Code Grid */}
              <div className="mt-8 border-t border-slate-900/60 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>NODE: SIT_GULBARGA</span>
                <span>VERIFIED: SECURE</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
