import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Github, Linkedin, Send, ArrowRight } from 'lucide-react'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const socialLinks = [
    { icon: Mail, label: "Email", href: "mailto:michael.rusiana11@gmail.com", username: "michael.rusiana11@gmail.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/michael-angelo-rusiana-a26808365/", username: "Michael Angelo Rusiana" },
    { icon: Github, label: "GitHub", href: "https://github.com/mikerusiana", username: "mikerusiana" } // Assuming GitHub, can be removed if not needed
  ]

  const handleSubmit = (e) => {
    // If using Formspree, the form action handles it natively, 
    // but we can add some local state for a loading spinner.
    setIsSubmitting(true)
    setTimeout(() => setIsSubmitting(false), 2000) // Simulated loading
  }

  return (
    <section id="contact" className="relative py-32 px-6 bg-[#050508] md:py-40 border-t border-white/[0.02] snap-start scroll-mt-0">

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Intro & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-gradient-to-r from-blue-500 to-transparent animate-pulse-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
                Get In Touch
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 font-['Space_Grotesk'] leading-[1.1]">
              Let's Build Something <br/>
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Extraordinary</span>
            </h2>
            <p className="text-xl text-slate-400 mb-16 max-w-md leading-relaxed">
              Whether you have a role in mind, a project to discuss, or just want to say hi, I am currently open to new opportunities.
            </p>
            
            <div className="space-y-6">
              {socialLinks.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group w-full max-w-md"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1 font-medium tracking-wide uppercase">{link.label}</p>
                      <p className="text-base font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {link.username}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl border border-white/[0.02] bg-white/[0.01]" />
            <div className="relative border border-white/10 bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl">
              
              {/* TODO: Create an account on formspree.io, create a form, and paste the endpoint URL in the action attribute below */}
              {/* Example: action="https://formspree.io/f/xabcdefg" */}
              <form 
                action="YOUR_FORMSPREE_ENDPOINT_HERE" 
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-400 ml-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-400 ml-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Tell me about your project or opportunity..."
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-xl text-base font-semibold hover:bg-white/90 transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-32 pt-10 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Michael Angelo O. Rusiana. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm">
            Designed & Built with React, Vite & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </section>
  )
}
