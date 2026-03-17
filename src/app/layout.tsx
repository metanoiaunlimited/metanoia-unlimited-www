import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DynamicFavicon } from '@/components/DynamicFavicon';

export const metadata: Metadata = {
    title: 'Metanoia Unlimited LLC',
    description: 'A movement to restore balance in the chaos through commerce, community, advanced systems, future infrastructure, and a 10-year Tikkun O\'lam mission.',
    keywords: ['Metanoia', 'AI', 'Leviathan', 'HaChazal', 'blockchain', 'community', 'ecommerce'],
    icons: {
        icon: '/favicon-metanoia.svg',
        apple: '/favicon-metanoia.svg',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                {/* Safety net: ensure content is visible if Framer Motion JS hasn't hydrated yet */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `setTimeout(function(){document.querySelectorAll('[style]').forEach(function(e){if(e.style.opacity==='0'){e.style.opacity='1';e.style.transform='none';e.style.transition='opacity .5s,transform .5s'}})},2500)`,
                    }}
                />
                <noscript>
                    <style>{`[style*="opacity"]{opacity:1!important;transform:none!important}`}</style>
                </noscript>
            </head>
            <body className="min-h-screen antialiased">
                <DynamicFavicon />
                {/* Cosmic background layers */}
                <div className="cosmic-bg" aria-hidden="true" />
                <div className="star-field" aria-hidden="true" />

                {/* Site chrome */}
                <Header />
                <main className="relative z-10">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
