'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { DisclaimerBlock } from '@/components/DisclaimerBlock';
import { siteConfig } from '@/lib/config';

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function MetaversePage() {
    const discordUrl = siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl;

    return (
        <>
            {/* ━━━ HERO ━━━ */}
            <HeroSection
                headline="Enter the Metaverse"
                subheadline="You've seen the vision. Now step into the community layer where participation, rewards, and future-building converge."
                backgroundImage={siteConfig.assets.metaverseHeroImage || undefined}
            >
                <CTAButton href="/leviathan-of-hashem" label="Shatter the Metaverse? →" variant="gold" />
            </HeroSection>

            {/* ━━━ MONTHLY GIVEAWAYS ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🗓️ Monthly Giveaways
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        Every month, active Metaverse members are eligible for exclusive giveaways — tech, crypto, access passes, and more.
                    </p>
                </div>

                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: '🎧', title: 'Tech Drops', desc: 'Premium tech gear delivered to active community members.' },
                        { icon: '₿', title: 'Crypto Rewards', desc: 'Monthly crypto giveaways for qualifying participants.' },
                        { icon: '🎫', title: 'Access Passes', desc: 'Exclusive event access and early feature unlocks.' },
                        { icon: '🎨', title: 'NFT Collectibles', desc: 'Limited-edition digital collectibles tied to real utility.' },
                    ].map((card, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass rounded-2xl p-6 text-center hover:glow-gold transition-all duration-300">
                            <span className="text-4xl block mb-3">{card.icon}</span>
                            <h3 className="font-display text-xs font-bold text-mu-amber tracking-wide uppercase mb-2">{card.title}</h3>
                            <p className="text-white/60 text-sm">{card.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <DisclaimerBlock />
            </SectionWrapper>

            {/* ━━━ COMMUNITY PARTICIPATION BENEFITS ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-cyan mb-3 text-glow-cyan">
                        ⚡ Participation Benefits
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        The Metaverse isn&apos;t passive. The more you give, the more the ecosystem gives back.
                    </p>
                </div>

                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    {[
                        { icon: '🏅', title: 'Rank Progression', desc: 'Active members climb community ranks unlocking deeper access, influence, and recognition.' },
                        { icon: '📢', title: 'Community Voice', desc: 'Vote on project direction, feature priorities, and community initiatives. Your input shapes the future.' },
                        { icon: '🎓', title: 'Learning Tracks', desc: 'Access exclusive educational content on AI, blockchain, ecommerce, and the tools we\'re building.' },
                        { icon: '🤝', title: 'Builder Network', desc: 'Connect with other visionaries, developers, and creators working toward the same mission.' },
                    ].map((card, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass-cyan rounded-2xl p-6 hover:glow-cyan transition-all duration-300">
                            <span className="text-3xl block mb-3">{card.icon}</span>
                            <h3 className="font-display text-sm font-bold text-mu-cyan tracking-wide mb-2">{card.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{card.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ VIDEO + CTA + QR BLOCK ━━━ */}
            <SectionWrapper>
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    {/* Video side */}
                    <div>
                        <Link href="/leviathan-of-hashem" className="block relative rounded-2xl overflow-hidden border border-mu-cyan/20 glow-cyan group">
                            {siteConfig.assets.metaverseVideo ? (
                                <video
                                    src={siteConfig.assets.metaverseVideo}
                                    playsInline
                                    autoPlay
                                    muted
                                    loop
                                    className="w-full rounded-2xl"
                                />
                            ) : siteConfig.assets.visionVideo ? (
                                <video
                                    src={siteConfig.assets.visionVideo}
                                    playsInline
                                    autoPlay
                                    muted
                                    loop
                                    className="w-full rounded-2xl"
                                />
                            ) : (
                                <div className="h-72 bg-gradient-to-br from-mu-purple/20 to-mu-cyan/10 flex items-center justify-center">
                                    <span className="text-6xl opacity-30">🎬</span>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <span className="font-display text-xs font-bold text-white/80 bg-black/50 px-4 py-2 rounded-lg tracking-wider">
                                    ▶ EXPLORE LEVIATHAN
                                </span>
                            </div>
                        </Link>

                        {/* QR under video */}
                        {siteConfig.assets.metaverseQRCodeImage && (
                            <div className="mt-4 flex items-center gap-4">
                                <a
                                    href={discordUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 hover:scale-105 transition-transform"
                                >
                                    <Image
                                        src={siteConfig.assets.metaverseQRCodeImage}
                                        alt="QR — Join Discord"
                                        width={80}
                                        height={80}
                                        className="rounded-lg"
                                    />
                                </a>
                                <p className="text-white/40 text-xs">Scan the QR code to jump straight into our Discord community.</p>
                            </div>
                        )}
                    </div>

                    {/* CTA side */}
                    <div className="text-center lg:text-left">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-4 text-glow-gold">
                            🐉 Shatter the Metaverse
                        </h2>
                        <p className="text-white/60 leading-relaxed mb-6">
                            You&apos;ve entered the community. You&apos;ve seen the vision unfold.
                            Now it&apos;s time to see the engine that powers everything —
                            HaShem&apos;s Leviathan, the AI command hub at the heart of this movement.
                        </p>
                        <p className="text-white/50 text-sm leading-relaxed mb-8">
                            The Leviathan page reveals the full ecosystem: Moshe Blockchain, autonomous commerce,
                            the robotics layer, and the developer platform. This is where the future gets built.
                        </p>
                        <CTAButton href="/leviathan-of-hashem" label="Shatter the Metaverse? →" variant="gold" />
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
