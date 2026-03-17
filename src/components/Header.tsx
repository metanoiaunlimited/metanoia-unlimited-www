'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/lib/config';

export function Header() {
    const pathname = usePathname() ?? '';
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-mu-amber/20">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-mu-amber tracking-wider">
                    <span className="text-2xl">🐉</span>
                    <span className="hidden sm:inline">Metanoia Unlimited</span>
                    <span className="sm:hidden">Metanoia</span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {siteConfig.nav.map((item) => {
                        const active = !item.external && (pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)));
                        const cls = `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active
                            ? 'text-mu-amber bg-mu-amber/10 shadow-[0_0_12px_rgba(255,215,0,0.2)]'
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                            }`;
                        return item.external ? (
                            <a
                                key={item.href}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cls}
                            >
                                {item.label}
                            </a>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cls}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    aria-label="Toggle navigation"
                >
                    <motion.span animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-mu-amber" />
                    <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block w-6 h-0.5 bg-mu-amber" />
                    <motion.span animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-mu-amber" />
                </button>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden glass border-t border-mu-amber/10"
                    >
                        <div className="flex flex-col px-4 py-3 gap-1">
                            {siteConfig.nav.map((item) => {
                                const active = !item.external && (pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)));
                                const cls = `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${active ? 'text-mu-amber bg-mu-amber/10' : 'text-white/70 hover:text-white hover:bg-white/5'}`;
                                return item.external ? (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setOpen(false)}
                                        className={cls}
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className={cls}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
