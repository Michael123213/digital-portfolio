import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Bot, Workflow, Zap, BrainCircuit, Cpu, Layers, ArrowRight, ExternalLink, ChevronRight, Sparkles, X, MessageSquare, Settings2, Database, Mail, FileCheck } from 'lucide-react'
import ConstellationBackground from './ConstellationBackground'

// ── AI PHILOSOPHY / APPROACH ────────────────────────────────────────────────────
const approachPillars = [
  {
    icon: BrainCircuit,
    title: 'AI-Augmented Thinking',
    description: 'I treat AI as a force multiplier — not a replacement. Every workflow I build starts with a clear business problem and uses AI to remove bottlenecks, not add complexity.',
  },
  {
    icon: Layers,
    title: 'Full Pipeline Ownership',
    description: 'From data ingestion to final output, I own the entire automation pipeline: triggers, data cleaning, AI processing, conditional routing, and delivery.',
  },
  {
    icon: Settings2,
    title: 'Guardrails-First Design',
    description: 'Every AI system I build includes scope constraints, fallback paths, and human-in-the-loop checkpoints where the stakes demand them.',
  },
]

// ── CASE STUDIES ────────────────────────────────────────────────────────────────
const caseStudies = [
  {
    id: 'cert-pipeline',
    number: '01',
    badge: 'Workflow Automation',
    color: 'violet',
    accentText: 'text-violet-400',
    accentBorder: 'border-violet-500/40',
    accentGlow: 'shadow-[0_0_30px_rgba(168,85,247,0.25)]',
    accentBg: 'bg-violet-500/15',
    dotColor: 'bg-violet-500',
    title: 'Zero-Touch E-Certificate & Data Cleaning Pipeline',
    context: 'Sangguniang Kabataan Council — Community Seminars',
    problem: 'After each council-hosted seminar, attendees submitted their names through Google Forms with inconsistent casing, typos, and formatting errors. Staff manually corrected each entry, generated certificates in Canva one-by-one, and emailed them individually — a process that took 3–4 hours per event for 50+ attendees.',
    solution: 'Built an end-to-end automated pipeline using Activepieces and n8n that triggers on form submission, runs AI text processing to clean and normalize attendee names, dynamically generates personalized PDF certificates, and delivers them via email — all without manual intervention.',
    impact: [
      'Reduced certificate issuance from 3–4 hours to under 2 minutes per event',
      'Eliminated manual data cleaning errors entirely',
      'Scaled seamlessly from 50 to 200+ attendees with zero additional effort',
      'Freed staff time for program planning instead of admin busywork',
    ],
    stack: ['Activepieces', 'n8n', 'AI Text Processing', 'Webhooks', 'Mail APIs', 'PDF Generation', 'Google Forms'],
    workflow: [
      { step: 'Trigger', detail: 'Google Form submission fires webhook', icon: Zap },
      { step: 'Clean', detail: 'AI normalizes name casing, fixes typos', icon: BrainCircuit },
      { step: 'Generate', detail: 'Dynamic PDF certificate from template', icon: FileCheck },
      { step: 'Deliver', detail: 'Personalized email with attachment', icon: Mail },
    ],
  },
  {
    id: 'legal-ai',
    number: '02',
    badge: 'AI Assistant',
    color: 'cyan',
    accentText: 'text-cyan-400',
    accentBorder: 'border-cyan-500/40',
    accentGlow: 'shadow-[0_0_30px_rgba(56,189,248,0.25)]',
    accentBg: 'bg-cyan-500/15',
    dotColor: 'bg-cyan-500',
    title: 'In-Browser AI Legal Assistant with Compliance Guardrails',
    context: 'Abigail Miller Law Office — Client-Facing Website',
    problem: 'The law firm had no online presence and relied entirely on referrals. Potential clients couldn\'t find service information or get answers to common questions outside business hours — and there was no scalable way to handle initial inquiries without consuming attorney time.',
    solution: 'Engineered a custom AI assistant powered by Groq/Llama, embedded directly into the firm\'s Next.js website. The assistant answers general questions about the firm\'s services and practice areas 24/7, with carefully designed system-prompt guardrails that prevent it from giving actual legal advice — a critical compliance and liability requirement.',
    impact: [
      '24/7 client engagement without attorney involvement',
      'System-prompt guardrails ensure no unauthorized legal advice is dispensed',
      'Reduced initial inquiry response time from days to seconds',
      'Established the firm\'s first digital presence with built-in lead qualification',
    ],
    stack: ['Groq', 'Llama', 'Next.js', 'Prompt Engineering', 'System Prompts', 'Vercel'],
    workflow: [
      { step: 'Input', detail: 'Client types natural-language question', icon: MessageSquare },
      { step: 'Guard', detail: 'System prompt filters scope + compliance', icon: Settings2 },
      { step: 'Process', detail: 'Groq/Llama generates contextual response', icon: BrainCircuit },
      { step: 'Respond', detail: 'Scoped answer with disclaimer if needed', icon: Bot },
    ],
    liveUrl: 'https://millerlawoffice.me/',
  },
  {
    id: 'cv-pipeline',
    number: '03',
    badge: 'Computer Vision + IoT',
    color: 'emerald',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/40',
    accentGlow: 'shadow-[0_0_30px_rgba(52,211,153,0.25)]',
    accentBg: 'bg-emerald-500/15',
    dotColor: 'bg-emerald-500',
    title: 'AI-Driven PET Plastic Sorting & Extrusion Pipeline',
    context: 'PARecycle — Capstone Project (Silliman University SINERGY TBI)',
    problem: 'PET plastic sorting is largely manual and error-prone. Contaminated batches can\'t be cleanly extruded into reusable filament, and there was no affordable, automated solution for small-scale recycling operations.',
    solution: 'Built the full AI pipeline: curated and annotated a custom dataset in Roboflow, trained a YOLOv8 model in Google Colab, and deployed it on-device to a Raspberry Pi 4 via NCNN for real-time PET bottle classification. The CV output controls a servo-actuated gate that routes items to the correct processing channel, feeding into a dual-zone PID-controlled extruder on ESP32.',
    impact: [
      'Real-time PET classification at inference speeds suitable for conveyor operation',
      'Three-layer safety safeguard system for the 200W heating-barrel extruder',
      'Full pipeline: CV sorting → gate routing → PID extrusion → rPET filament output',
      'Secured incubator support under Silliman University SINERGY TBI',
    ],
    stack: ['YOLOv8', 'Roboflow', 'NCNN', 'Raspberry Pi 4', 'ESP32', 'PID Control', 'Google Colab', 'Embedded C/C++'],
    workflow: [
      { step: 'Capture', detail: 'Camera feed on Raspberry Pi 4', icon: Cpu },
      { step: 'Classify', detail: 'YOLOv8 model identifies PET bottles', icon: BrainCircuit },
      { step: 'Route', detail: 'Servo gate directs to correct channel', icon: Workflow },
      { step: 'Extrude', detail: 'PID-controlled dual-zone heating', icon: Zap },
    ],
  },
  {
    id: 'campaign-ai',
    number: '04',
    badge: 'AI Content Operations',
    color: 'amber',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-500/40',
    accentGlow: 'shadow-[0_0_30px_rgba(245,158,11,0.25)]',
    accentBg: 'bg-amber-500/15',
    dotColor: 'bg-amber-500',
    title: 'AI-Assisted Digital Campaign & Content Workflows',
    context: 'SK San Sebastian — Public Engagement & Youth Programs',
    problem: 'The youth council needed consistent, high-quality publicity materials across sports festivals, environmental drives, and youth assemblies — but had no dedicated design or copywriting staff and limited turnaround time between events.',
    solution: 'Established a repeatable AI-assisted content workflow: used generative AI and prompt engineering to draft campaign copy, combined with Canva for visual layouts. Built a lightweight editorial process where AI handles first-draft generation and the team reviews and publishes — cutting content production time by over 60%.',
    impact: [
      'Reduced content turnaround from days to hours per campaign',
      'Consistent visual and tonal identity across all council communications',
      'Scaled content output for concurrent programs without additional headcount',
      'AI-drafted copy quality high enough to require only light editing before publish',
    ],
    stack: ['Generative AI', 'Prompt Engineering', 'Canva', 'Social Media Analytics', 'Content Strategy'],
    workflow: [
      { step: 'Brief', detail: 'Define campaign goals and audience', icon: FileCheck },
      { step: 'Draft', detail: 'AI generates copy variations', icon: BrainCircuit },
      { step: 'Design', detail: 'Visual layout in Canva from templates', icon: Sparkles },
      { step: 'Publish', detail: 'Review, approve, and distribute', icon: ArrowRight },
    ],
  },
]

// ── TOOLKIT ─────────────────────────────────────────────────────────────────────
const toolkitCategories = [
  {
    label: 'Automation Platforms',
    tools: ['n8n', 'Activepieces', 'Make.com', 'Webhooks'],
    color: 'text-violet-400',
    bg: 'bg-violet-500/15',
    border: 'border-violet-500/30',
  },
  {
    label: 'AI & LLMs',
    tools: ['Groq / Llama', 'Prompt Engineering', 'System Prompts', 'AI Agents', 'Generative AI'],
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/15',
    border: 'border-cyan-500/30',
  },
  {
    label: 'Computer Vision',
    tools: ['YOLOv8', 'Roboflow', 'NCNN', 'Google Colab'],
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
  },
  {
    label: 'Integration & Delivery',
    tools: ['API Integration', 'Mail APIs', 'PDF Generation', 'Webhook Automation', 'Data Pipelines'],
    color: 'text-amber-400',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
  },
]

// ── CASE STUDY WORKFLOW VISUALIZER ──────────────────────────────────────────────
function WorkflowPipeline({ steps, accentText, dotColor }) {
  return (
    <div className="mt-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-5">System Flow</p>
      <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-0">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
              className="flex items-center flex-1"
            >
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${dotColor.replace('bg-', 'bg-')}/20 border ${dotColor.replace('bg-', 'border-')}/40 flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${accentText}`} />
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-bold uppercase tracking-widest ${accentText}`}>{step.step}</p>
                  <p className="text-xs text-slate-400 leading-snug mt-0.5">{step.detail}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate-600 mx-1 flex-shrink-0 hidden sm:block" />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ── CASE STUDY DETAIL MODAL ─────────────────────────────────────────────────────
function CaseStudyModal({ study, onClose }) {
  if (!study) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0c1024] rounded-[2rem] border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(168,85,247,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top accent line */}
        <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-${study.color === 'violet' ? 'violet' : study.color === 'cyan' ? 'cyan' : study.color === 'emerald' ? 'emerald' : 'amber'}-400/80 to-transparent`} />

        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 md:p-12">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${study.accentBorder} bg-white/[0.03] mb-6`}>
            <div className={`w-1.5 h-1.5 rounded-full ${study.dotColor}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${study.accentText}`}>{study.badge}</span>
          </div>

          <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">{study.title}</h2>
          <p className="text-sm text-slate-400 mb-8">{study.context}</p>

          <div className="h-px w-full bg-white/[0.06] mb-8" />

          {/* Problem */}
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400 mb-3">The Problem</p>
            <p className="text-slate-300 leading-relaxed">{study.problem}</p>
          </div>

          {/* Solution */}
          <div className="mb-8">
            <p className={`text-xs font-bold uppercase tracking-[0.2em] ${study.accentText} mb-3`}>The Solution</p>
            <p className="text-slate-300 leading-relaxed">{study.solution}</p>
          </div>

          {/* Flow */}
          <WorkflowPipeline steps={study.workflow} accentText={study.accentText} dotColor={study.dotColor} />

          {/* Impact */}
          <div className="mt-8 mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-4">Measurable Impact</p>
            <ul className="space-y-3">
              {study.impact.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-200">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${study.dotColor} opacity-80`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {study.stack.map((tag, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10">{tag}</span>
              ))}
            </div>
          </div>

          {/* Live Link */}
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl ${study.accentBg} border ${study.accentBorder} text-sm font-bold text-white hover:bg-white/10 transition-all`}
            >
              <ExternalLink className={`w-4 h-4 ${study.accentText}`} />
              View Live Site
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── MAIN COMPONENT ──────────────────────────────────────────────────────────────
export default function AISystems() {
  const [selectedStudy, setSelectedStudy] = useState(null)

  return (
    <section
      id="ai-systems"
      data-theme="ai-systems"
      className="section-theme relative overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-32 md:py-40"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      {/* Top luminous boundary */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.7)]" />

      {/* Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.18)_0%,rgba(56,189,248,0.14)_45%,transparent_70%)] blur-[110px]" />
        <div className="absolute top-1/3 right-1/4 w-[750px] h-[750px] rounded-full bg-violet-600/[0.14] blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[650px] h-[650px] rounded-full bg-cyan-500/[0.12] blur-[130px]" />
      </div>

      {/* Constellation */}
      <div className="absolute inset-0 pointer-events-none">
        <ConstellationBackground density="sparse" showMeteors={false} showLines={true} lineColor="168, 85, 247" opacity={0.25} />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* ── SECTION HEADER ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-violet-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">AI Systems & Workflows</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            BUILDING WITH{' '}
            <span className="bg-gradient-to-r from-white via-violet-200 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
              AI
            </span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            I don't just use AI tools — I architect systems around them. These are real workflows and AI-integrated systems I've designed, built, and shipped for real clients and communities.
          </p>
        </motion.div>

        {/* ── MY APPROACH — 3 PILLARS ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-24"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500 mb-8">How I Think About AI</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {approachPillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1.5 rounded-[1.5rem] border border-violet-500/15 bg-violet-500/[0.03] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative rounded-2xl border border-white/15 bg-slate-900/60 backdrop-blur-xl p-7 h-full transition-all group-hover:border-violet-400/40 group-hover:bg-slate-900/80">
                    <div className="w-11 h-11 rounded-xl bg-violet-500/20 border border-violet-400/40 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-violet-300" />
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white mb-3">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{pillar.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* ── CASE STUDIES ────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-cyan-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Case Studies</span>
          </div>
          <h3 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl mb-4">
            SYSTEMS I'VE{' '}
            <span className="bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent">
              SHIPPED
            </span>
          </h3>
          <p className="max-w-2xl text-base text-slate-400 mb-14">
            Click any card to explore the full problem → solution → impact breakdown with system flow diagrams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-28">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Watermark number */}
              <div
                className="absolute -top-8 -left-3 font-['Space_Grotesk'] font-black leading-none select-none pointer-events-none z-0"
                style={{ fontSize: 'clamp(5rem, 10vw, 8rem)', color: 'rgba(168,85,247,0.07)' }}
              >
                {study.number}
              </div>

              {/* Ghost border */}
              <div className={`absolute -inset-2 rounded-[2rem] border ${study.accentBorder.replace('/40', '/15')} bg-white/[0.015] pointer-events-none z-0`} />

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -6, transition: { duration: 0.35, ease: [0.19, 1, 0.22, 1] } }}
                onClick={() => setSelectedStudy(study)}
                className={`relative z-10 rounded-[1.75rem] bg-slate-900/70 backdrop-blur-xl border border-white/20 overflow-hidden cursor-pointer transition-all hover:border-white/40 ${study.accentGlow}`}
              >
                {/* Top accent */}
                <div className={`h-px w-full bg-gradient-to-r from-transparent via-${study.color}-400/60 to-transparent`} />

                <div className="p-7 md:p-8">
                  {/* Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${study.accentBorder} bg-white/[0.03] mb-5`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${study.dotColor}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${study.accentText}`}>{study.badge}</span>
                  </div>

                  <h4 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{study.title}</h4>
                  <p className="text-sm text-slate-400 mb-5">{study.context}</p>

                  {/* Mini workflow preview */}
                  <div className="flex items-center gap-2 mb-5">
                    {study.workflow.map((step, i) => {
                      const Icon = step.icon
                      return (
                        <div key={i} className="flex items-center gap-1.5">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${study.accentBg} border ${study.accentBorder}`}>
                            <Icon className={`w-3.5 h-3.5 ${study.accentText}`} />
                          </div>
                          {i < study.workflow.length - 1 && <ChevronRight className="w-3 h-3 text-slate-600" />}
                        </div>
                      )
                    })}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {study.stack.slice(0, 4).map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-300 bg-white/5 border border-white/10">{tag}</span>
                    ))}
                    {study.stack.length > 4 && (
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-400 bg-white/[0.03] border border-white/10">+{study.stack.length - 4}</span>
                    )}
                  </div>

                  <p className={`text-xs font-semibold uppercase tracking-widest ${study.accentText} flex items-center gap-1`}>
                    View full case study <ArrowRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ── AI TOOLKIT ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-violet-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">AI Toolkit</span>
          </div>
          <h3 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl mb-12">
            TOOLS I{' '}
            <span className="bg-gradient-to-r from-white via-violet-200 to-purple-400 bg-clip-text text-transparent">
              WORK WITH
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {toolkitCategories.map((cat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-white/15 bg-slate-900/60 backdrop-blur-xl p-7 hover:border-white/30 transition-all"
              >
                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${cat.color} mb-5`}>{cat.label}</p>
                <div className="flex flex-wrap gap-2.5">
                  {cat.tools.map((tool, i) => (
                    <span key={i} className={`px-4 py-2 rounded-xl text-sm font-semibold text-white/90 ${cat.bg} border ${cat.border} hover:scale-105 hover:-translate-y-0.5 transition-all cursor-default`}>
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── CLOSING CTA ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block rounded-[2rem] border border-violet-400/30 bg-gradient-to-b from-violet-950/60 via-slate-900/85 to-slate-950/90 backdrop-blur-xl p-10 md:p-14 shadow-[0_12px_45px_rgba(139,92,246,0.22)]">
            <BrainCircuit className="w-12 h-12 text-violet-300 mx-auto mb-5" />
            <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to build AI-powered solutions?
            </h3>
            <p className="text-slate-400 max-w-lg mx-auto mb-8">
              Whether you need workflow automation, an AI assistant, or a computer vision pipeline — I can take it from concept to production.
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('portfolio-tab', { detail: 'services' }))}
              className="inline-flex items-center gap-3 px-8 py-3 bg-white text-slate-950 rounded-xl text-sm font-bold hover:bg-slate-100 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_45px_rgba(255,255,255,0.5)] hover:scale-105"
            >
              See How I Can Help
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedStudy && <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />}
      </AnimatePresence>
    </section>
  )
}
