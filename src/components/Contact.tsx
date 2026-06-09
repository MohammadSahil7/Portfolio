import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Terminal, ShieldAlert } from 'lucide-react';
import { Github, Linkedin } from './Icons';


export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = 'Sender name is required';
    if (!formState.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formState.subject.trim()) newErrors.subject = 'Subject header is required';
    if (!formState.message.trim()) newErrors.message = 'Payload body is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const simulateTerminalSubmit = async () => {
    setIsSubmitting(true);
    setTerminalLogs([]);
    
    const logs = [
      'Establishing connection to mail.sahil.node...',
      'Encrypting text payload with TLS_AES_256_GCM...',
      'Verifying sender socket credentials...',
      'Routing packet via secure gateway nodes...',
      'Dispatched mail packet successfully! [ACK_200]'
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setTerminalLogs(prev => [...prev, logs[i]]);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      simulateTerminalSubmit();
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <div className="font-mono text-cyan-400 text-sm tracking-widest uppercase">
            [ CONTACT_ESTABLISH // SOCK_CONNECT ]
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Get in Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto md:mx-0 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick contact Details (Left Side) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white font-mono">
                Connect Node
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Have a question, automation project, or networking security query? Drop a message in the system console or connect directly via secondary channels.
              </p>
            </div>

            <div className="space-y-4 font-mono text-sm">
              {/* Email Card */}
              <a 
                href="mailto:mohammedsahil58012@gmail.com" 
                className="flex items-center space-x-4 p-4 bg-slate-900/20 border border-slate-850 hover:border-cyan-500/30 rounded-lg transition-all duration-300 group"
              >
                <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded text-cyan-400 group-hover:text-cyan-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">PRIMARY_EMAIL:</span>
                  <span className="text-slate-200 group-hover:text-white break-all">mohammedsahil58012@gmail.com</span>
                </div>
              </a>

              {/* Phone Card */}
              <a 
                href="tel:+919036668911" 
                className="flex items-center space-x-4 p-4 bg-slate-900/20 border border-slate-850 hover:border-emerald-500/30 rounded-lg transition-all duration-300 group"
              >
                <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded text-emerald-400 group-hover:text-emerald-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">PHONE_DIAL:</span>
                  <span className="text-slate-200 group-hover:text-white">+91 9036668911</span>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center space-x-4 p-4 bg-slate-900/20 border border-slate-850 rounded-lg">
                <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">GEOLOCATION:</span>
                  <span className="text-slate-200">Karnataka, India</span>
                </div>
              </div>
            </div>

            {/* Social linkages footer */}
            <div className="flex space-x-4 pt-4">
              <a 
                href="https://github.com/sahilm2" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-slate-900/50 hover:bg-slate-900 border border-slate-850 hover:border-cyan-500/40 text-slate-400 hover:text-white px-4 py-2.5 rounded text-xs font-mono transition-all duration-300"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>GITHUB_NODE</span>
              </a>
              <a 
                href="https://linkedin.com/in/mohammed-sahil-4861442a6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-slate-900/50 hover:bg-slate-900 border border-slate-850 hover:border-cyan-500/40 text-slate-400 hover:text-white px-4 py-2.5 rounded text-xs font-mono transition-all duration-300"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>LINKEDIN_NODE</span>
              </a>
            </div>
          </div>

          {/* Contact Form Terminal / Success Card (Right Side) */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-slate-900/20 border border-slate-850 rounded-lg p-6 md:p-8 relative">
              
              {isSubmitting ? (
                /* Terminal Processing Loader state */
                <div className="min-h-[350px] flex flex-col justify-center font-mono text-left bg-slate-950 border border-slate-800 rounded p-6">
                  <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-900 pb-3 mb-4">
                    <span className="flex items-center gap-1">
                      <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <span>DISPATCH_DAEMON // SECURE_SOCKET</span>
                    </span>
                    <span className="text-cyan-400 text-[10px]">ENCRYPTING...</span>
                  </div>
                  
                  <div className="space-y-2 text-xs md:text-sm">
                    {terminalLogs.map((log, index) => (
                      <p 
                        key={index}
                        className={log.includes('[ACK_200]') ? 'text-emerald-400' : 'text-slate-400'}
                      >
                        &gt; {log}
                      </p>
                    ))}
                    {terminalLogs.length < 5 && (
                      <p className="text-cyan-400 animate-pulse">&gt; _</p>
                    )}
                  </div>
                </div>
              ) : submitSuccess ? (
                /* Success Card state */
                <div className="min-h-[350px] flex flex-col items-center justify-center space-y-4 text-center font-mono py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-neon-green shadow-sm animate-bounce">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight pt-2">
                    Transmission Dispatched
                  </h3>
                  <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                    Packet routed successfully. Check the telemetry buffer. I will parse your signal and respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="font-mono text-xs text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10 px-4 py-2 rounded transition-all duration-300 mt-4"
                  >
                    [&gt; REINITIALIZE_TERMINAL]
                  </button>
                </div>
              ) : (
                /* Main interactive form state */
                <form onSubmit={handleSubmit} className="space-y-4 text-left font-mono">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400 uppercase tracking-wide">SENDER_NAME:</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formState.name}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-950 border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500'} rounded p-3 text-sm text-slate-200 focus:outline-none transition-colors duration-200`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" />{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400 uppercase tracking-wide">SENDER_EMAIL:</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-950 border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500'} rounded p-3 text-sm text-slate-200 focus:outline-none transition-colors duration-200`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-[10px] text-red-500 flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" />{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 uppercase tracking-wide">HEADER_SUBJECT:</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={formState.subject}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-950 border ${errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500'} rounded p-3 text-sm text-slate-200 focus:outline-none transition-colors duration-200`}
                      placeholder="Security Automation Inquiry"
                    />
                    {errors.subject && <span className="text-[10px] text-red-500 flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" />{errors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 uppercase tracking-wide">BODY_PAYLOAD:</label>
                    <textarea 
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-950 border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500'} rounded p-3 text-sm text-slate-200 focus:outline-none transition-colors duration-200 resize-none`}
                      placeholder="Initialize message stream content..."
                    />
                    {errors.message && <span className="text-[10px] text-red-500 flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5" />{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3.5 px-4 rounded tracking-wide transition-all duration-300 shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/30"
                    >
                      <Send className="w-4 h-4" />
                      <span>DISPATCH_SIGNAL</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
