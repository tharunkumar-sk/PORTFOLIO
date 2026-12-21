import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCopy,
  FaCheck,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaPaperPlane,
} from 'react-icons/fa';
import Tilt3DCard from '../components/Tilt3DCard';
import { useActionFeedback } from '../components/ActionFeedback';
import { PROFILE } from '../data/portfolioData';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

const Contact = () => {
  const { triggerRedirect } = useActionFeedback();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({ type: 'info', message: `Email: ${PROFILE.email}` });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false || data.success === 'false') {
        throw new Error(data.message || 'Could not send via FormSubmit');
      }

      setStatus({
        type: 'success',
        message: 'Message delivered straight to my inbox! Thanks for reaching out.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message: `Delivery failed right now—please click the Mail button beside GitHub or copy ${PROFILE.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 bg-obsidian text-white overflow-hidden"
    >
      {/* Giant Backdrop Typography */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-12 md:top-8 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-heading font-extrabold text-[18vw] md:text-[15vw] leading-none tracking-tighter text-white/[0.06] whitespace-nowrap">
          CONTACT
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto pt-8 md:pt-14">
          {/* Overlapping 3D Tilted Glowing Cyan-to-Violet Card */}
          <Tilt3DCard
            maxTilt={5}
            glareColor="rgba(255, 255, 255, 0.14)"
            className="rounded-[2rem] p-[2px] bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-600 shadow-neon-violet"
          >
            <div className="rounded-[calc(2rem-2px)] bg-midnight/95 backdrop-blur-xl p-7 sm:p-10 md:p-12">
              <div className="grid md:grid-cols-12 gap-10 items-start">
                {/* Left Direct Contact Details */}
                <div className="md:col-span-5 space-y-6">
                  <div>
                    <span className="inline-block font-mono text-xs uppercase tracking-widest text-cyan-300 mb-2">
                      Let&apos;s Connect
                    </span>
                    <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-3">
                      Ready to build <span className="text-gradient">AI together</span>?
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Want to collaborate on AI/ML, Generative AI, or intelligent automation? Send a message directly to my inbox.
                    </p>
                  </div>

                  {/* Copy Email & Phone Pills */}
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-cyan-400/10 border border-white/15 hover:border-cyan-400/40 text-left transition-all"
                    >
                      <span className="text-xs font-mono text-cyan-200 truncate">
                        {PROFILE.email}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 shrink-0">
                        {copied ? <FaCheck /> : <FaCopy />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </span>
                    </button>

                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-violet-500/10 border border-white/15 hover:border-violet-400/40 text-xs font-mono text-slate-200 transition-all"
                    >
                      <FaPhoneAlt className="text-violet-400 shrink-0" />
                      <span>{PROFILE.phone}</span>
                    </a>
                  </div>

                  {/* LinkedIn, GitHub, and Mail right beside GitHub */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => triggerRedirect(PROFILE.linkedin, 'LinkedIn')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 hover:border-cyan-400/50 text-xs font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <FaLinkedin className="text-base" />
                      <span>LinkedIn</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => triggerRedirect(PROFILE.github, 'GitHub')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 hover:border-violet-400/50 text-xs font-semibold text-slate-200 hover:text-violet-300 transition-colors"
                    >
                      <FaGithub className="text-base" />
                      <span>GitHub</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => triggerRedirect(PROFILE.gmailComposeUrl, 'Gmail Compose')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 hover:border-cyan-400/50 text-xs font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
                    >
                      <FaEnvelope className="text-sm" />
                      <span>Mail</span>
                    </motion.button>
                  </div>
                </div>

                {/* Right Direct-to-Inbox Form */}
                <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, team, or AI project..."
                      className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 resize-none"
                    />
                  </div>

                  {status.message && (
                    <div
                      className={`px-4 py-3 rounded-xl text-xs font-medium border ${
                        status.type === 'success'
                          ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-200'
                          : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                      }`}
                    >
                      {status.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-obsidian bg-gradient-to-r from-cyan-400 to-violet-400 hover:shadow-neon-cyan transition-all disabled:opacity-60"
                  >
                    <FaPaperPlane className="text-sm" />
                    <span>{isSubmitting ? 'Sending to Inbox...' : 'Send Message'}</span>
                  </button>
                </form>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;
