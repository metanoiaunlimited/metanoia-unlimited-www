'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { siteConfig } from '@/lib/config';

export default function ContactPage() {
    const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [honeypot, setHoneypot] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (honeypot) return; // spam bot caught
        setFormState('sending');
        // TODO: wire up real form backend (Formspree, Cloudflare Worker, etc.)
        setTimeout(() => setFormState('success'), 1200);
    };

    return (
        <>
            {/* ━━━ HERO ━━━ */}
            <HeroSection
                headline="Contact Us"
                subheadline="Questions, collaborations, or just want to connect? Reach out to Metanoia Unlimited."
            />

            {/* ━━━ CONTACT GRID ━━━ */}
            <SectionWrapper>
                <div className="grid lg:grid-cols-2 gap-10">
                    {/* LEFT — Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass rounded-2xl p-8"
                    >
                        <h2 className="font-display text-2xl font-bold text-mu-amber mb-6 text-glow-gold">
                            Send a Message
                        </h2>

                        {formState === 'success' ? (
                            <div className="text-center py-12">
                                <span className="text-5xl block mb-4">✨</span>
                                <p className="text-mu-cyan font-display text-lg font-bold mb-2">Message Sent!</p>
                                <p className="text-white/60 text-sm">We&apos;ll get back to you as soon as possible.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Honeypot */}
                                <input
                                    type="text"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    className="absolute opacity-0 pointer-events-none"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                />
                                <div>
                                    <label htmlFor="name" className="block text-white/70 text-sm mb-1">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-mu-cyan transition"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-white/70 text-sm mb-1">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-mu-cyan transition"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-white/70 text-sm mb-1">Subject</label>
                                    <select
                                        id="subject"
                                        required
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-mu-cyan transition"
                                    >
                                        <option value="" className="bg-mu-dark">Select a topic...</option>
                                        <option value="general" className="bg-mu-dark">General Inquiry</option>
                                        <option value="collaboration" className="bg-mu-dark">Collaboration / Partnership</option>
                                        <option value="press" className="bg-mu-dark">Press / Media</option>
                                        <option value="developer" className="bg-mu-dark">Developer / Builder Inquiry</option>
                                        <option value="support" className="bg-mu-dark">Support</option>
                                        <option value="other" className="bg-mu-dark">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-white/70 text-sm mb-1">Message</label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={5}
                                        className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-mu-cyan transition resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={formState === 'sending'}
                                    className="w-full py-3 rounded-lg font-display font-bold text-sm tracking-wider uppercase bg-gradient-to-r from-mu-cyan to-mu-purple text-white hover:opacity-90 transition disabled:opacity-50"
                                >
                                    {formState === 'sending' ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* RIGHT — Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="glass-cyan rounded-2xl p-8">
                            <h3 className="font-display text-lg font-bold text-mu-cyan mb-4">📧 Direct Contact</h3>
                            <div className="space-y-3 text-white/60">
                                {!siteConfig.contactEmail.startsWith('PASTE_') && (
                                    <p>
                                        <span className="text-white/40 text-sm">Email: </span>
                                        <a href={`mailto:${siteConfig.contactEmail}`} className="text-mu-cyan hover:underline">{siteConfig.contactEmail}</a>
                                    </p>
                                )}
                                {!siteConfig.phoneNumber.startsWith('PASTE_') && (
                                    <p>
                                        <span className="text-white/40 text-sm">Phone: </span>
                                        <a href={`tel:${siteConfig.phoneNumber}`} className="text-mu-amber hover:underline">{siteConfig.phoneNumber}</a>
                                    </p>
                                )}
                                {(siteConfig.contactEmail.startsWith('PASTE_') && siteConfig.phoneNumber.startsWith('PASTE_')) && (
                                    <p className="text-white/50 text-sm italic">Contact details coming soon. Use the form or join Discord.</p>
                                )}
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-8">
                            <h3 className="font-display text-lg font-bold text-mu-amber mb-4 text-glow-gold">🌐 Connect With Us</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {Object.entries(siteConfig.socialLinks)
                                    .filter(([, url]) => !url.startsWith('PASTE_'))
                                    .map(([platform, url]) => (
                                        <a
                                            key={platform}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass rounded-lg px-4 py-3 text-sm text-white/60 hover:text-mu-cyan hover:border-mu-cyan/30 transition capitalize text-center"
                                        >
                                            {platform}
                                        </a>
                                    ))}
                                {Object.values(siteConfig.socialLinks).every((url) => url.startsWith('PASTE_')) && (
                                    <p className="col-span-2 text-white/40 text-sm italic text-center">Social links coming soon.</p>
                                )}
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-8 text-center">
                            <h3 className="font-display text-lg font-bold text-mu-violet mb-4" style={{ textShadow: '0 0 16px rgba(124,58,237,0.5)' }}>
                                💬 Join the Community
                            </h3>
                            <p className="text-white/60 text-sm mb-5">
                                The fastest way to connect is through our Discord. Ask questions, share ideas, and be part of the movement.
                            </p>
                            <CTAButton
                                href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                                label="Join Discord →"
                                variant="primary"
                                external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                            />
                        </div>
                    </motion.div>
                </div>
            </SectionWrapper>
        </>
    );
}
