'use client';

import { motion } from 'framer-motion';
import { HeroSection } from '@/components/HeroSection';
import { SectionWrapper } from '@/components/SectionWrapper';
import { CTAButton } from '@/components/CTAButton';
import { ShopifyInventoryGrid } from '@/components/ShopifyInventoryGrid';
import { siteConfig } from '@/lib/config';

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function ShopPage() {
    return (
        <>
            {/* ━━━ HERO ━━━ */}
            <HeroSection
                headline="Shop the Movement"
                subheadline="Merch, gear, and tools from Metanoia Unlimited — every purchase fuels the mission."
            >
                <CTAButton href="#products" label="Browse Collection" variant="gold" />
            </HeroSection>

            {/* ━━━ FEATURED PRODUCTS ━━━ */}
            <SectionWrapper id="products">
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-amber mb-3 text-glow-gold">
                        🛍️ Featured Products
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto">
                        Every item represents the vision. Rep the movement, support the ecosystem.
                    </p>
                </div>
                <ShopifyInventoryGrid />
            </SectionWrapper>

            {/* ━━━ WHY SHOP WITH US ━━━ */}
            <SectionWrapper>
                <div className="text-center mb-10">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-mu-cyan mb-3 text-glow-cyan">
                        Why Shop With Metanoia?
                    </h2>
                </div>
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: '🌱', title: 'Mission-Driven', desc: 'Every purchase supports the 10-year Tikkun O\'lam mission — restoration over exploitation.' },
                        { icon: '✨', title: 'Exclusive Drops', desc: 'Limited-edition collections that you won\'t find anywhere else. First 100 members get early access.' },
                        { icon: '🏆', title: 'Quality Built', desc: 'Premium materials and designs crafted to represent the movement with pride.' },
                        { icon: '🚀', title: 'Early Access', desc: 'Discord members and waitlist subscribers get first dibs on new releases and restocks.' },
                        { icon: '🔗', title: 'Future Crypto Payments', desc: 'We\'re building toward accepting Moshe crypto and other digital currencies.' },
                        { icon: '💜', title: 'Community Powered', desc: 'Designs sourced from community ideas. Your voice shapes what we create.' },
                    ].map((item, i) => (
                        <motion.div key={i} variants={fadeUp} className="glass rounded-2xl p-6 hover:glow-cyan transition-all duration-300 text-center">
                            <span className="text-4xl block mb-3">{item.icon}</span>
                            <h3 className="font-display text-sm font-bold text-mu-cyan tracking-wide mb-2">{item.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionWrapper>

            {/* ━━━ CTA ━━━ */}
            <SectionWrapper narrow className="text-center">
                <div className="glass-cyan rounded-2xl p-10">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-mu-amber mb-4 text-glow-gold">
                        Want Early Access to Drops?
                    </h2>
                    <p className="text-white/60 mb-6 max-w-lg mx-auto">
                        Join the Discord community or sign up for the waitlist to get notified before anyone else.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <CTAButton
                            href={siteConfig.discordInviteUrl.startsWith('PASTE_') ? '#' : siteConfig.discordInviteUrl}
                            label="Join Discord →"
                            variant="primary"
                            external={!siteConfig.discordInviteUrl.startsWith('PASTE_')}
                        />
                        <CTAButton href="/leviathan-of-hashem#waitlist" label="Join Waitlist" variant="secondary" />
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
