'use client';

import Image from 'next/image';
import { siteConfig } from '@/lib/config';

interface VideoQRSectionProps {
    videoSrc?: string;
    qrSrc?: string;
    qrLink?: string;
    videoPoster?: string;
}

export function VideoQRSection({
    videoSrc = siteConfig.assets.visionVideo,
    qrSrc = siteConfig.assets.discordQR,
    qrLink = siteConfig.discordInviteUrl,
}: VideoQRSectionProps) {
    return (
        <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Video */}
            <div className="md:col-span-2">
                {videoSrc ? (
                    <div className="relative rounded-2xl overflow-hidden border border-mu-cyan/20 glow-cyan">
                        <video
                            src={videoSrc}
                            controls
                            playsInline
                            autoPlay
                            muted
                            loop
                            className="w-full rounded-2xl"
                            style={{ maxHeight: '70vh', objectFit: 'contain' }}
                        />
                    </div>
                ) : (
                    <div className="rounded-2xl border border-mu-cyan/20 bg-mu-dark/50 flex items-center justify-center h-72">
                        <p className="text-white/40 font-display text-sm">Video coming soon</p>
                    </div>
                )}
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center gap-4">
                <div className="glass rounded-2xl p-6 text-center">
                    <p className="font-display text-xs font-semibold text-mu-amber tracking-wider uppercase mb-4">
                        Join the Community
                    </p>
                    {qrSrc ? (
                        <a
                            href={qrLink.startsWith('PASTE_') ? '#' : qrLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block hover:scale-105 transition-transform"
                        >
                            <Image
                                src={qrSrc}
                                alt="Scan to join Discord"
                                width={200}
                                height={200}
                                className="rounded-xl mx-auto"
                            />
                        </a>
                    ) : (
                        <div className="w-48 h-48 rounded-xl bg-white/5 flex items-center justify-center mx-auto">
                            <span className="text-4xl">📱</span>
                        </div>
                    )}
                    <p className="mt-3 text-[11px] text-white/50">Scan to join our Discord</p>
                </div>
            </div>
        </div>
    );
}
