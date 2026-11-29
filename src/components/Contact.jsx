import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Mail, Github, Linkedin, Send, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react'
import ConstellationBackground from './ConstellationBackground'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null

  const socialLinks = [
    { icon: Mail, label: "Email", href: "mailto:micharlangelorusiana11@gmail.com", username: "micharlangelorusiana11@gmail.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/michael-angelo-rusiana-a206083b5/", username: "Michael Angelo Rusiana" },
    { icon: Github, label: "GitHub", href: "https://github.com/Michael123213", username: "Michael123213" },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    try {
      const res = await fetch('https://formspree.io/f/xdayzrel', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(e.target),
      })
      if (res.ok) {
        setSubmitStatus('success')
        setFormState({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-32 md:py-40"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 via-purple-400/70 to-transparent shadow-[0_0_25px_rgba(56,189,248,0.8)]" />`n      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.25)_0%,rgba(99,102,241,0.2)_50%,transparent_75%)] blur-[110px]" />
        <div className="absolute top-1/3 left-1/5 w-[750px] h-[750px] rounded-full bg-cyan-600/[0.18] blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-indigo-600/[0.18] blur-[140px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 via-purple-400/70 to-transparent shadow-[0_0_25px_rgba(56,189,248,0.8)]" />`n      <div className="absolute inset-0 pointer-events-none">
        <ConstellationBackground density="sparse" showMeteors={true} showLines={true} lineColor="147, 197, 253" opacity={0.28} />
      </div>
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
            <p className="text-xl text-slate-200 mb-16 max-w-md leading-relaxed">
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
                    className="flex items-center gap-6 p-4 rounded-2xl bg-slate-900/70 border border-white/20 hover:border-cyan-400/50 hover:bg-slate-900/90 shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] transition-all group w-full max-w-md"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/[0.08] flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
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
            <div className="absolute -inset-4 rounded-3xl border border-white/[0.04] bg-white/[0.02]" />
            <div className="relative border border-white/20 bg-slate-900/70 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.5)]">
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                  >
                    <CheckCircle className="w-16 h-16 text-green-400" />
                    <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">Message Sent!</h3>
                    <p className="text-slate-400 max-w-xs">Thanks for reaching out. I'll get back to you as soon as possible.</p>
                    <button
                      onClick={() => setSubmitStatus(null)}
                      className="mt-4 px-6 py-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 text-sm transition-all"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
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
                        className="w-full bg-slate-950/80 border border-white/20 rounded-xl px-5 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 shadow-inner transition-all"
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
                        className="w-full bg-slate-950/80 border border-white/20 rounded-xl px-5 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 shadow-inner transition-all"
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
                        className="w-full bg-slate-950/80 border border-white/20 rounded-xl px-5 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 shadow-inner transition-all resize-none"
                      />
                    </div>

                    <AnimatePresence>
                      {submitStatus === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          Something went wrong. Please try again or email me directly.
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full group relative flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-950 rounded-xl text-base font-bold hover:bg-slate-100 shadow-[0_0_35px_rgba(255,255,255,0.35)] hover:shadow-[0_0_50px_rgba(255,255,255,0.6)] transition-all duration-300 disabled:opacity-70"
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
                  </motion.form>
                )}
              </AnimatePresence>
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
