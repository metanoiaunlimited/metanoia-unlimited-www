import Link from 'next/link';
import { siteConfig } from '@/lib/config';

const socials = [
    { key: 'discord', icon: '💬', label: 'Discord' },
    { key: 'instagram', icon: '📸', label: 'Instagram' },
    { key: 'tiktok', icon: '🎵', label: 'TikTok' },
    { key: 'youtube', icon: '▶️', label: 'YouTube' },
    { key: 'x', icon: '𝕏', label: 'X' },
    { key: 'facebook', icon: '📘', label: 'Facebook' },
] as const;

export function Footer() {
    return (
        <footer className="relative z-10 border-t border-mu-amber/20 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
                {/* Top row */}
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-display text-xl font-bold text-mu-amber mb-3">
                            🐉 {siteConfig.brandName}
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                            A movement to restore balance in the chaos through commerce, community,
                            advanced systems, future infrastructure, and a 10-year Tikkun O&apos;lam mission.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-display text-sm font-semibold text-mu-cyan tracking-wider uppercase mb-4">Explore</h4>
                        <div className="grid grid-cols-2 gap-2">
                            {siteConfig.nav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm text-white/50 hover:text-mu-amber transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link href="/portals/contractors" className="text-sm text-white/50 hover:text-mu-amber transition-colors">
                                Portals
                            </Link>
                        </div>
                    </div>

                    {/* Contact + Socials */}
                    <div>
                        <h4 className="font-display text-sm font-semibold text-mu-cyan tracking-wider uppercase mb-4">Connect</h4>
                        <div className="space-y-2 mb-4">
                            {siteConfig.contactEmail && !siteConfig.contactEmail.startsWith('PASTE_') && (
                                <p className="text-sm text-white/60">✉️ {siteConfig.contactEmail}</p>
                            )}
                            {siteConfig.phoneNumber && !siteConfig.phoneNumber.startsWith('PASTE_') && (
                                <p className="text-sm text-white/60">📞 {siteConfig.phoneNumber}</p>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {socials.map(({ key, icon, label }) => {
                                const url = siteConfig.socialLinks[key as keyof typeof siteConfig.socialLinks];
                                if (!url || url.startsWith('PASTE_')) return null;
                                return (
                                    <a
                                        key={key}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-lg glass flex items-center justify-center text-lg hover:glow-gold transition-all hover:scale-110"
                                        aria-label={label}
                                    >
                                        {icon}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* CTA row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
                    <p className="text-white/40 text-xs">
                        &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
                    </p>
                    <Link
                        href="/vision"
                        className="px-6 py-3 rounded-lg border-2 border-mu-amber text-mu-amber font-display text-sm font-bold tracking-wider hover:bg-mu-amber/10 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] transition-all"
                    >
                        Escape the Matrix? →
                    </Link>
                </div>
            </div>
        </footer>
    );
}
