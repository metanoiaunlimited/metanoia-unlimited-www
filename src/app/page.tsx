'use client';

import { motion } from 'framer-motion';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { ShopifyInventoryGrid } from '@/components/ShopifyInventoryGrid';
import { DisclaimerBlock } from '@/components/DisclaimerBlock';
import { siteConfig } from '@/lib/config';

/* ── Animation helpers ── */
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function HomePage() {
    return (
        <>
            {/* ━━━ 1. HERO IMAGE HEADER ━━━ */}
            <section className="relative w-full pt-16 overflow-hidden">
                {/* Full-width hero image */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="relative w-full"
                >
                    <img
                        src={siteConfig.assets.homeHeroImage}
                        alt="Metanoia Unlimited — Find balance in the chaos"
                        className="w-full h-auto object-cover"
                        style={{ maxHeight: '85vh' }}
                    />
                    {/* Bottom fade into dark */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-mu-darker to-transparent" />
                </motion.div>

                {/* CTA buttons overlaid near bottom */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                    className="absolute bottom-12 left-0 right-0 flex flex-wrap items-center justify-center gap-4 z-10 px-4"
                >
                    <CTAButton href="/vision" label="Escape the Matrix?" variant="gold" />
                    <CTAButton
                        href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                        label="Join the First 100"
                        variant="primary"
                        external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                    />
                    <CTAButton href="/shop" label="Explore the Shop" variant="secondary" />
                </motion.div>
            </section>

            {/* ━━━ 2. INTRO TO METANOIA (directly under hero image) ━━━ */}
            <SectionWrapper narrow>
                <div className="text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-6 text-glow-gold"
                    >
                        The Movement
                    </motion.h2>
                    <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
                        Metanoia Unlimited LLC is not just a company — it is a living, growing ecosystem designed to fuse
                        ecommerce, AI, community, restoration, and future-ready infrastructure into one unstoppable movement.
                        We exist to shift the balance of power, possibility, and participation back into the hands of the people.
                    </p>
                </div>
            </SectionWrapper>

            {/* ━━━ 3. HACHAZAL — FOUNDER SECTION ━━━ */}
            <SectionWrapper>
                <div className="grid md:grid-cols-5 gap-10 items-center">
                    {/* Portrait area */}
                    <div className="md:col-span-2 flex justify-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="w-64 h-64 rounded-full bg-gradient-to-br from-mu-purple/30 to-mu-cyan/20 border-2 border-mu-amber/30 flex items-center justify-center glow-purple"
                        >
                            {/* TODO: Replace with HaChazal portrait image */}
                            <span className="text-7xl">🐉</span>
                        </motion.div>
                    </div>

                    {/* Copy */}
                    <div className="md:col-span-3">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-4 text-glow-gold">
                            Meet HaChazal
                        </h2>
                        <p className="text-mu-cyan text-sm font-display tracking-wider uppercase mb-4">
                            {siteConfig.founderSubtitle}
                        </p>
                        <p className="text-white/70 leading-relaxed mb-4">
                            HaChazal stands at the intersection of wisdom, innovation, and transformation —
                            building systems meant to restore power, possibility, and participation back to the people.
                        </p>
                        <p className="text-white/60 leading-relaxed">
                            As the visionary founder of Metanoia Unlimited LLC, HaChazal guides this movement with a
                            singular mission: to find balance in the chaos, fuse ancient insight with future-ready
                            technology, and build the infrastructure for a world that heals instead of exploits.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            {/* ━━━ 4. PROJECTS HUB — subdomain links ━━━ */}
            <SectionWrapper id="projects">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold"
                    >
                        🚀 Our Projects
                    </motion.h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        Everything we&apos;re building — click any card to explore.
                    </p>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={stagger}
                    className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
                >
                    {siteConfig.projects.map((project) => (
                        <motion.a
                            key={project.name}
                            variants={fadeUp}
                            href={project.url}
                            target={project.url.startsWith('http') ? '_blank' : undefined}
                            rel={project.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="glass rounded-2xl p-6 border border-mu-amber/20 hover:border-mu-amber/50 hover:glow-gold transition-all duration-300 group block"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-display text-lg font-bold text-white group-hover:text-mu-amber transition-colors">
                                    {project.name}
                                </h3>
                                <span className={`font-display text-[10px] font-bold tracking-wider px-2 py-1 rounded border border-current ${project.statusColor}`}>
                                    {project.status}
                                </span>
                            </div>
                            <p className="text-mu-cyan text-xs font-display tracking-wider uppercase mb-2">{project.tagline}</p>
                            <p className="text-white/60 text-sm leading-relaxed mb-3">{project.description}</p>
                            <span className="text-mu-amber text-xs font-display tracking-widest group-hover:translate-x-1 inline-block transition-transform">
                                EXPLORE →
                            </span>
                        </motion.a>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ 5. VIDEO GALLERY — paste YouTube IDs in config.ts ━━━ */}
            <SectionWrapper id="videos">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold"
                    >
                        🎬 Watch &amp; Learn
                    </motion.h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        See the vision in action — demos, stories, and announcements.
                    </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {siteConfig.videos.map((video) => (
                        <div key={video.title} className="glass rounded-2xl overflow-hidden border border-mu-purple/30">
                            {video.placeholder ? (
                                <div className="bg-mu-darker/80 aspect-video flex flex-col items-center justify-center gap-3 p-4">
                                    <span className="text-4xl">▶️</span>
                                    <p className="text-white/30 font-display text-xs tracking-wider text-center uppercase">
                                        VIDEO COMING SOON
                                    </p>
                                    <p className="text-white/20 text-xs text-center">{video.title}</p>
                                </div>
                            ) : (
                                <div className="aspect-video">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${video.youtubeId}`}
                                        title={video.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="border-0"
                                    />
                                </div>
                            )}
                            <div className="p-3">
                                <p className="text-white/70 text-sm font-display">{video.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* ━━━ 6. THE FIRST 100 — DISCORD REWARDS ━━━ */}
            <SectionWrapper className="text-center">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={stagger}
                >
                    <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🏆 The First 100
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-mu-cyan text-sm font-display tracking-wider uppercase mb-8">
                        Exclusive rewards for our earliest believers
                    </motion.p>

                    <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
                        {[
                            { icon: '🎁', title: 'Free Giveaways', desc: 'The first 100 Discord members are eligible for exclusive free prize giveaways.' },
                            { icon: '💎', title: 'Merit-Based Membership', desc: 'Earn your place through activity, contribution, and community presence. Real participation unlocks real benefits.' },
                            { icon: '🐉', title: '12 Months Free', desc: 'Qualifying early members receive 12 months of Leviathan of HaShem subscription — completely free.' },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                className="glass rounded-2xl p-6 hover:glow-gold transition-all duration-300"
                            >
                                <span className="text-4xl block mb-3">{card.icon}</span>
                                <h3 className="font-display text-sm font-bold text-mu-amber tracking-wide mb-2">{card.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <CTAButton
                        href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                        label="Join the Discord →"
                        variant="primary"
                        external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                    />

                    <DisclaimerBlock text="Giveaway terms, eligibility criteria, and fulfillment rules are subject to final published program rules. Benefits described above are part of the planned program vision and may be modified before official launch." />
                </motion.div>
            </SectionWrapper>

            {/* ━━━ 7. 10-YEAR TIKKUN O'LAM MISSION ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🌍 The 10-Year Tikkun O&apos;lam Mission
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        A long-term mission roadmap to heal the world through innovation, restoration, and community-powered systems.
                    </p>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={stagger}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {[
                        { icon: '🌿', title: 'Vertical Gardens', desc: 'Build vertical gardens and regenerative systems that bring sustainable food production into urban spaces.' },
                        { icon: '🏗️', title: 'Carbon Scraping Towers', desc: 'Develop carbon scraping towers designed to help clean the atmosphere and fight climate degradation.' },
                        { icon: '⚖️', title: 'Wealth Redistribution', desc: 'Create systems that shift opportunity and wealth back into the hands of the people — not corporations.' },
                        { icon: '🤖', title: 'AI + Robotics Fusion', desc: 'Fuse ecommerce, AI, robotics, and community infrastructure into one growing ecosystem for the future.' },
                        { icon: '🔄', title: 'Restoration Over Exploitation', desc: 'Build a future where innovation serves restoration instead of exploitation — technology with purpose.' },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            className="glass-cyan rounded-2xl p-6 hover:glow-cyan transition-all duration-300"
                        >
                            <span className="text-4xl block mb-3">{item.icon}</span>
                            <h3 className="font-display text-sm font-bold text-mu-cyan tracking-wide mb-2">{item.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ 8. SHOP THE MOVEMENT — SHOPIFY ━━━ */}
            <SectionWrapper id="shop">
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🛍️ Shop the Movement
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        Premium gear and products that represent the mission. Every purchase fuels the movement forward.
                    </p>
                </div>
                <ShopifyInventoryGrid />
                <div className="text-center mt-8">
                    <CTAButton href="/shop" label="View Full Shop →" variant="secondary" />
                </div>
            </SectionWrapper>
        </>
    );
}
