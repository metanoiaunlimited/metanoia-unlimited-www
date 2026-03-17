'use client';

import { motion } from 'framer-motion';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { WaitlistForm } from '@/components/WaitlistForm';
import { DisclaimerBlock } from '@/components/DisclaimerBlock';
import { siteConfig } from '@/lib/config';

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function LeviathanPage() {
    return (
        <>
            {/* ━━━ HERO ━━━ */}
            <HeroSection
                headline="Leviathan of HaShem"
                subheadline="The layered ecosystem combining community, AI, commerce, automation, and future infrastructure — all under one vision."
                backgroundImage={siteConfig.assets.leviathanHeroImage || undefined}
            >
                <CTAButton href="#waitlist" label="Join the Waitlist" variant="gold" />
            </HeroSection>

            {/* ━━━ WAITLIST FORM ━━━ */}
            <SectionWrapper id="waitlist" narrow>
                <WaitlistForm
                    title="Join the Leviathan Waitlist"
                    subtitle="Be among the first to access the full ecosystem when it launches."
                />
            </SectionWrapper>

            {/* ━━━ BODY IMAGE ━━━ */}
            <SectionWrapper>
                <motion.div
                    initial={{ opacity: 0, scale: 1.02 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="rounded-2xl overflow-hidden border border-mu-cyan/20 glow-cyan"
                >
                    <img
                        src={siteConfig.assets.leviathanBodyImage}
                        alt="Leviathan of HaShem — Ecosystem Vision"
                        className="w-full h-auto object-cover"
                    />
                </motion.div>
            </SectionWrapper>

            {/* ━━━ WHAT IS LEVIATHAN ━━━ */}
            <SectionWrapper narrow>
                <div className="text-center">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-6 text-glow-gold">
                        🐉 What is Leviathan of HaShem?
                    </h2>
                    <p className="text-white/70 text-lg leading-relaxed mb-4">
                        Leviathan of HaShem is not a single product — it is a layered, living ecosystem designed to fuse
                        AI, commerce, blockchain, community, robotics, and environmental restoration into one unified engine
                        for the future.
                    </p>
                    <p className="text-white/60 leading-relaxed mb-4">
                        At its core, Leviathan is a Synthetic Intelligence controller — an operator-level hub
                        that brings together the best capabilities of every AI platform under one interface. But it goes
                        far beyond that. Leviathan is the backbone of the entire Metanoia Unlimited vision.
                    </p>
                    <p className="text-white/50 leading-relaxed">
                        Every layer — from AI command to autonomous commerce to the robotics stack — is designed to work
                        together, scale together, and evolve together. This is infrastructure built for decades, not quarters.
                    </p>
                </div>
            </SectionWrapper>

            {/* ━━━ CORE LAYERS ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-cyan mb-3 text-glow-cyan">
                        ⚙️ Ecosystem Layers
                    </h2>
                </div>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: '🧠', title: 'AI Command Hub', desc: 'Unified control of ChatGPT, Manus, HeyGen, Bardeen, Watson IoT, and more — all from one operator interface.' },
                        { icon: '📊', title: 'Data Intelligence', desc: 'Advanced scraping, analytics, and machine learning pipelines feeding real-time insight into every system.' },
                        { icon: '💰', title: 'Automated Trading', desc: 'PyGBT-powered trading bots and financial automation layers with operator oversight.' },
                        { icon: '🎯', title: 'AI Lead Generation', desc: 'Automated prospect identification, scoring, outreach, and conversion across multiple channels.' },
                        { icon: '💎', title: 'CRM+ Intelligence', desc: 'AI-driven customer relationship management with predictive analytics and sentiment analysis.' },
                        { icon: '🎮', title: 'Operator Control', desc: 'Single unified dashboard commanding all AI systems, data flows, and automation layers.' },
                    ].map((layer, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass-cyan rounded-2xl p-6 hover:glow-cyan transition-all duration-300">
                            <span className="text-4xl block mb-3">{layer.icon}</span>
                            <h3 className="font-display text-sm font-bold text-mu-cyan tracking-wide mb-2">{layer.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{layer.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ COMMUNITY REWARDS & MEMBERSHIP PATH ━━━ */}
            <SectionWrapper narrow className="text-center">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-6 text-glow-gold">
                    🏆 Community Rewards &amp; Membership Path
                </h2>
                <p className="text-white/70 leading-relaxed mb-4">
                    Leviathan isn&apos;t just technology — it&apos;s a community-powered movement. Your activity, contribution,
                    and presence within the ecosystem can unlock deeper access, exclusive membership tiers, and long-term benefits.
                </p>
                <p className="text-white/60 leading-relaxed mb-4">
                    Active members who contribute early may qualify for lifetime-style membership opportunities, priority
                    access to new features, and deeper integration with the platform as it grows.
                </p>
                <p className="text-white/50 leading-relaxed">
                    The path is merit-based. Real participation is recognized and rewarded. The more you build with us,
                    the more the ecosystem gives back.
                </p>
                <DisclaimerBlock text="Membership paths, benefit tiers, and reward structures described here are part of the planned program vision. Final criteria, eligibility, and terms are subject to published program rules before official launch." />
            </SectionWrapper>

            {/* ━━━ MOSHE BLOCKCHAIN ━━━ */}
            <SectionWrapper>
                <div className="glass rounded-2xl p-8 sm:p-12">
                    <div className="text-center mb-8">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-violet mb-3" style={{ textShadow: '0 0 20px rgba(124,58,237,0.6)' }}>
                            ⛓️ Moshe Blockchain
                        </h2>
                        <span className="inline-block px-4 py-1 rounded-full bg-mu-purple/20 border border-mu-violet/30 text-mu-violet text-[10px] font-display font-bold tracking-wider uppercase">
                            Draft Vision — Pending Technical &amp; Legal Review
                        </span>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4 text-white/60 leading-relaxed">
                        <p>
                            Moshe Blockchain is envisioned as a purpose-built blockchain infrastructure designed for interoperability,
                            transparency, and community-driven governance. The goal is to create a chain that connects seamlessly
                            across existing blockchain ecosystems while maintaining speed, low cost, and environmental consciousness.
                        </p>
                        <p>
                            Planned capabilities include cross-chain interoperability, live-streaming payroll processing,
                            developer-friendly smart contract frameworks, and deep integration with the Leviathan ecosystem.
                        </p>
                        <p>
                            Moshe is designed to be open to developers — inviting builders to contribute, extend, and create
                            on top of a chain built with purpose, not just profit.
                        </p>
                    </div>
                    <DisclaimerBlock text="All blockchain specifications, interoperability claims, payroll features, speed benchmarks, and technical capabilities described are aspirational draft vision. They have not been independently verified and are subject to extensive technical development, testing, and legal review before any public launch." />
                </div>
            </SectionWrapper>

            {/* ━━━ MOSHE CRYPTO ━━━ */}
            <SectionWrapper>
                <div className="glass rounded-2xl p-8 sm:p-12">
                    <div className="text-center mb-8">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-green mb-3" style={{ textShadow: '0 0 20px rgba(34,197,94,0.6)' }}>
                            💰 Moshe Crypto
                        </h2>
                        <span className="inline-block px-4 py-1 rounded-full bg-mu-green/20 border border-mu-green/30 text-mu-green text-[10px] font-display font-bold tracking-wider uppercase">
                            Draft Vision — Pending Legal &amp; Compliance Review
                        </span>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4 text-white/60 leading-relaxed">
                        <p>
                            Moshe crypto is envisioned as the native token of the Moshe Blockchain ecosystem — designed
                            for utility, governance, and community participation rather than speculation.
                        </p>
                        <p>
                            Planned token utility includes staking for ecosystem participation, governance voting
                            on community proposals, rewards distribution for contributors and active members,
                            and integration with the Leviathan commerce layer.
                        </p>
                        <p>
                            The vision includes future yield and staking mechanics, but all financial performance
                            claims, yield projections, and return expectations remain draft projections subject to
                            market conditions, regulatory requirements, and technical implementation.
                        </p>
                    </div>
                    <DisclaimerBlock text="All cryptocurrency, token, staking, yield, and financial return language is owner-provided draft vision text. Nothing here constitutes financial advice, an investment offering, or a guarantee of returns. All claims are subject to legal, regulatory, and technical review before any public offering." />
                </div>
            </SectionWrapper>

            {/* ━━━ AUTONOMOUS COMMERCE — VENDING MACHINE VISION ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🏪 Autonomous Commerce
                    </h2>
                    <p className="text-mu-cyan text-sm font-display tracking-wider uppercase mb-4">
                        The Vending Machine Vision
                    </p>
                    <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
                        The Metanoia ecommerce layer is evolving beyond a traditional storefront. The long-term vision
                        is an autonomous commerce system — like a vending machine that discovers products, manages inventory,
                        optimizes pricing, processes orders, and handles fulfillment with minimal human intervention.
                    </p>
                </div>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: '🔍', title: 'AI Product Discovery', desc: 'Machine learning identifies trending products, market gaps, and supplier opportunities automatically.' },
                        { icon: '📦', title: 'Automated Fulfillment', desc: 'Orders processed, packed, and shipped through integrated automation and logistics partnerships.' },
                        { icon: '💲', title: 'Dynamic Pricing', desc: 'AI-driven pricing optimization that responds to demand, competition, and market conditions in real time.' },
                        { icon: '🤖', title: 'Autonomous Operations', desc: 'The system runs, learns, and improves with minimal operator input — commerce as infrastructure.' },
                        { icon: '🔗', title: 'Blockchain Integration', desc: 'On-chain transaction transparency, supply chain verification, and crypto payment support.' },
                        { icon: '📈', title: 'Continuous Scaling', desc: 'The commerce engine scales with the ecosystem — more products, more channels, more capacity.' },
                    ].map((item, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass rounded-2xl p-6 hover:glow-gold transition-all duration-300">
                            <span className="text-3xl block mb-3">{item.icon}</span>
                            <h3 className="font-display text-xs font-bold text-mu-amber tracking-wide uppercase mb-2">{item.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ ROBOTICS LAYER ━━━ */}
            <SectionWrapper narrow className="text-center">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-cyan mb-6 text-glow-cyan">
                    🦾 The Robotics Layer
                </h2>
                <p className="text-white/70 leading-relaxed mb-4">
                    Beyond software, Leviathan&apos;s future includes a physical automation and robotics layer —
                    machines and systems designed to bring digital intelligence into the real world.
                </p>
                <p className="text-white/60 leading-relaxed mb-4">
                    This includes environmental systems (vertical gardens, carbon scraping towers),
                    warehouse and fulfillment robotics, and IoT-connected infrastructure that bridges
                    the digital ecosystem with tangible, real-world impact.
                </p>
                <p className="text-white/50 leading-relaxed">
                    The robotics layer is where restoration becomes physical — where technology stops being
                    abstract and starts building the world we actually want to live in.
                </p>
                <DisclaimerBlock text="Robotics and physical automation capabilities described are future roadmap items. Development timelines, capabilities, and implementation details are subject to change as the project evolves." />
            </SectionWrapper>

            {/* ━━━ FOR BUILDERS & DEVELOPERS ━━━ */}
            <SectionWrapper>
                <div className="glass-cyan rounded-2xl p-8 sm:p-12 text-center">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-cyan mb-4 text-glow-cyan">
                        👨‍💻 For Builders &amp; Developers
                    </h2>
                    <p className="text-white/70 leading-relaxed mb-4 max-w-2xl mx-auto">
                        Leviathan is designed to be open. We envision a future where developers, engineers, architects,
                        and builders can contribute to, build on top of, and extend every layer of this ecosystem.
                    </p>
                    <p className="text-white/60 leading-relaxed mb-8 max-w-2xl mx-auto">
                        From smart contract development on Moshe Blockchain to AI plugin creation for the Leviathan command hub
                        to physical automation integrations — this is infrastructure that invites collaboration.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <CTAButton href="#waitlist" label="Join the Waitlist" variant="primary" />
                        <CTAButton
                            href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                            label="Join Discord →"
                            variant="secondary"
                            external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                        />
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
