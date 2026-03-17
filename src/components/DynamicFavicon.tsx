'use client';

import { useEffect } from 'react';

/**
 * Swaps the browser-tab icon based on the current hostname.
 *
 * Favicon files in  public/ :
 *   • public/favicon-metanoia.svg   — main site icon  (www.metanoiaunlimited.com)
 *   • public/favicon-leviathan.svg  — Leviathan icon  (leviathan.metanoiaunlimited.com)
 *
 * Replace these SVGs with your real logos (.png or .svg, any size).
 */
export function DynamicFavicon() {
    useEffect(() => {
        const host = window.location.hostname;
        const isLeviathan = host.startsWith('leviathan.');

        const href = isLeviathan
            ? '/favicon-leviathan.svg'
            : '/favicon-metanoia.svg';

        // Update (or create) the <link rel="icon"> tag
        let link: HTMLLinkElement | null =
            document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }
        link.type = 'image/svg+xml';
        link.href = href;

        // Also set apple-touch-icon
        let apple: HTMLLinkElement | null =
            document.querySelector("link[rel='apple-touch-icon']");
        if (!apple) {
            apple = document.createElement('link');
            apple.rel = 'apple-touch-icon';
            document.head.appendChild(apple);
        }
        apple.href = href;
    }, []);

    return null;
}
