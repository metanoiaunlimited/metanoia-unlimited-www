'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

interface WaitlistFormProps {
    title?: string;
    subtitle?: string;
    variant?: 'waitlist' | 'giveaway';
}

export function WaitlistForm({
    title = 'Join the Waitlist',
    subtitle = 'Be among the first to experience what\'s coming.',
    variant = 'waitlist',
}: WaitlistFormProps) {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('sending');

        // TODO: Connect to Formspree / ConvertKit / Mailchimp / Supabase / custom API
        // For now, simulate success after a short delay
        setTimeout(() => setStatus('success'), 1200);
    }

    if (status === 'success') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-8 text-center max-w-lg mx-auto"
            >
                <span className="text-5xl block mb-4">✨</span>
                <h3 className="font-display text-xl font-bold text-mu-amber mb-2">You&apos;re In!</h3>
                <p className="text-white/60 text-sm">We&apos;ll be in touch soon. Welcome to the movement.</p>
            </motion.div>
        );
    }

    return (
        <div className="glass rounded-2xl p-8 max-w-lg mx-auto">
            <h3 className="font-display text-xl font-bold text-mu-amber mb-1">{title}</h3>
            <p className="text-white/50 text-sm mb-6">{subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-mu-cyan/50 focus:ring-1 focus:ring-mu-cyan/30 transition-colors"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-mu-cyan/50 focus:ring-1 focus:ring-mu-cyan/30 transition-colors"
                    />
                </div>

                <input
                    type="text"
                    name="discord"
                    placeholder="Discord Username (optional)"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-mu-cyan/50 focus:ring-1 focus:ring-mu-cyan/30 transition-colors"
                />

                {variant === 'waitlist' && (
                    <select
                        name="interest"
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white/70 text-sm focus:outline-none focus:border-mu-cyan/50 transition-colors"
                        defaultValue=""
                    >
                        <option value="" disabled>Area of Interest</option>
                        <option value="community">Community &amp; Discord</option>
                        <option value="ai">AI &amp; Leviathan</option>
                        <option value="ecommerce">Ecommerce &amp; Shop</option>
                        <option value="blockchain">Blockchain &amp; Crypto</option>
                        <option value="developer">Developer / Builder</option>
                        <option value="other">Other</option>
                    </select>
                )}

                {/* Honeypot anti-spam */}
                <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full px-6 py-4 rounded-xl font-display text-sm font-bold tracking-wider bg-gradient-to-r from-mu-cyan to-mu-purple text-white border border-mu-amber/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50"
                >
                    {status === 'sending' ? 'Sending...' : variant === 'giveaway' ? 'Enter Now' : 'Join the Waitlist'}
                </button>

                {status === 'error' && (
                    <p className="text-red-400 text-xs text-center">Something went wrong. Please try again.</p>
                )}
            </form>
        </div>
    );
}
