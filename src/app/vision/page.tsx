'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { VideoQRSection } from '@/components/VideoQRSection';
import { DisclaimerBlock } from '@/components/DisclaimerBlock';
import { FlyGuardian } from '@/components/vision/FlyGuardian';
import { siteConfig } from '@/lib/config';

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function VisionPage() {
    const videoRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    return (
        <>
            {/* ━━━ FLY GUARDIAN ━━━ */}
            <FlyGuardian videoRef={videoRef} ctaRef={ctaRef} />

            {/* ━━━ HERO ━━━ */}
            <HeroSection
                headline="The Vision"
                subheadline="You're not just visiting a website. You're being invited into a living movement — one that's building the future in real time."
            >
                <CTAButton href="/metaverse" label="Shatter the Metaverse? →" variant="gold" />
            </HeroSection>

            {/* ━━━ VIDEO + QR ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🎬 See the Vision
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">Watch. Listen. Then decide if you&apos;re ready to join.</p>
                </div>
                <div ref={videoRef}>
                    <VideoQRSection />
                </div>
            </SectionWrapper>

            {/* ━━━ WHY JOIN DISCORD ━━━ */}
            <SectionWrapper narrow className="text-center">
                <h2 className="font-display text-3xl font-bold text-mu-amber mb-6 text-glow-gold">
                    💬 Your Voice Matters Here
                </h2>
                <p className="text-white/70 text-lg leading-relaxed mb-4">
                    This isn&apos;t a one-way broadcast. Our Discord is where the community has a real voice in the project —
                    where ideas are heard, feedback shapes decisions, and the movement grows together.
                </p>
                <p className="text-white/50 leading-relaxed mb-8">
                    Join the conversation, connect with builders, and help decide where this goes next.
                </p>
                <CTAButton
                    href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                    label="Join the Discord →"
                    variant="primary"
                    external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                />
            </SectionWrapper>

            {/* ━━━ GIVEAWAYS & REWARDS ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🎁 Giveaways &amp; Rewards
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        Early supporters don&apos;t just watch — they get rewarded.
                    </p>
                </div>

                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: '🏆', title: 'Free Prize Giveaways', desc: 'Active community members are entered into exclusive prize draws — from tech gear to premium subscriptions.' },
                        { icon: '₿', title: 'Crypto Giveaways', desc: 'Participate in community events for chances to win crypto rewards. Details announced inside the Discord.' },
                        { icon: '🎨', title: 'NFT Airdrops', desc: 'Exclusive NFT drops for verified community members — collectible, valuable, and tied to membership benefits.' },
                        { icon: '💎', title: 'Exclusive Community Deals', desc: 'Members-only pricing, early access to products, and special bundles before they go public.' },
                        { icon: '🚀', title: 'Early Insider Access', desc: 'Be the first to test new features, explore new products, and shape the direction of the platform.' },
                        { icon: '🤝', title: 'Merit-Based Progression', desc: 'The more you contribute, the more you unlock. Real effort is recognized and rewarded.' },
                    ].map((card, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass rounded-2xl p-6 hover:glow-gold transition-all duration-300">
                            <span className="text-4xl block mb-3">{card.icon}</span>
                            <h3 className="font-display text-sm font-bold text-mu-amber tracking-wide mb-2">{card.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{card.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <DisclaimerBlock text="All giveaway, airdrop, and rewards programs are subject to final published terms, eligibility requirements, and applicable laws. Crypto and NFT rewards carry inherent risk and are not guaranteed investments." />
            </SectionWrapper>

            {/* ━━━ FINAL CTA ━━━ */}
            <SectionWrapper narrow className="text-center">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-4 text-glow-gold">
                    Ready for the Next Level?
                </h2>
                <p className="text-white/60 mb-8 max-w-lg mx-auto">
                    The Vision page is just the beginning. Step into the Metaverse and see what&apos;s waiting on the other side.
                </p>
                <div ref={ctaRef} className="inline-block">
                    <CTAButton href="/metaverse" label="Shatter the Metaverse? →" variant="gold" />
                </div>
            </SectionWrapper>
        </>
    );
}
