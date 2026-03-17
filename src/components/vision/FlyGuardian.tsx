'use client';

import { useEffect, useRef, useCallback } from 'react';
import { visionConfig } from '@/lib/visionConfig';

interface FlyGuardianProps {
    videoRef: React.RefObject<HTMLElement | null>;
    ctaRef: React.RefObject<HTMLElement | null>;
}

export function FlyGuardian({ videoRef, ctaRef }: FlyGuardianProps) {
    const flyRef = useRef<HTMLImageElement>(null);
    const cursorRef = useRef({ x: -200, y: -200 });
    const flyPosRef = useRef({ x: -200, y: -200 });
    const aggressionRef = useRef(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioStartedRef = useRef(false);
    const rafRef = useRef<number>(0);
    const wobbleRef = useRef(0);
    const dartTimerRef = useRef(0);
    const dartOffsetRef = useRef({ x: 0, y: 0 });
    const prefersReducedMotion = useRef(false);

    const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

    const getDistanceToElement = useCallback((el: HTMLElement | null, cx: number, cy: number) => {
        if (!el) return Infinity;
        const rect = el.getBoundingClientRect();
        const ex = rect.left + rect.width / 2;
        const ey = rect.top + rect.height / 2;
        return Math.hypot(cx - ex, cy - ey);
    }, []);

    useEffect(() => {
        if (!visionConfig.enabled) return;

        prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ─── Audio setup ───
        const audio = new Audio(visionConfig.flyAudio);
        audio.loop = true;
        audio.volume = 0;
        audio.preload = 'auto';
        audioRef.current = audio;

        const startAudio = () => {
            if (audioStartedRef.current) return;
            audioStartedRef.current = true;
            audio.play().catch(() => { });
        };

        // ─── Event handlers ───
        const onMouseMove = (e: MouseEvent) => {
            cursorRef.current = { x: e.clientX, y: e.clientY };
            startAudio();
        };

        const onScroll = () => { };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });

        // ─── Animation loop ───
        let lastTime = 0;

        const tick = (time: number) => {
            const dt = Math.min((time - lastTime) / 1000, 0.1);
            lastTime = time;

            const fly = flyRef.current;
            if (!fly) {
                rafRef.current = requestAnimationFrame(tick);
                return;
            }

            // Scroll progress
            const scrollProgress = clamp(
                window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
            );

            // Distances to guardians
            const cx = cursorRef.current.x;
            const cy = cursorRef.current.y;
            const distVideo = getDistanceToElement(videoRef.current, cx, cy);
            const distCTA = getDistanceToElement(ctaRef.current, cx, cy);
            const minDist = Math.min(distVideo, distCTA);

            // Proximity boost (high when close)
            const proximityThreshold = 300;
            const targetBoost = clamp(1 - minDist / proximityThreshold);

            // Aggression
            const baseAggression = scrollProgress;
            const finalAggression = clamp(baseAggression * 0.6 + targetBoost * 0.8);
            aggressionRef.current = finalAggression;

            const reduced = prefersReducedMotion.current;

            // Speed & wobble
            const speed = reduced ? 1 : 3 + finalAggression * 12;
            const wobbleIntensity = reduced ? 0 : 8 + finalAggression * 25;

            // Wobble
            wobbleRef.current += dt * (2 + finalAggression * 6);
            const wx = Math.sin(wobbleRef.current * 3.7) * wobbleIntensity;
            const wy = Math.cos(wobbleRef.current * 2.3) * wobbleIntensity;

            // Random darts
            dartTimerRef.current -= dt;
            if (dartTimerRef.current <= 0 && !reduced) {
                dartTimerRef.current = 0.5 + Math.random() * (2 - finalAggression * 1.5);
                const dartMag = 30 + finalAggression * 80;
                dartOffsetRef.current = {
                    x: (Math.random() - 0.5) * dartMag,
                    y: (Math.random() - 0.5) * dartMag,
                };
            }
            // Decay dart offset
            dartOffsetRef.current.x *= 0.92;
            dartOffsetRef.current.y *= 0.92;

            // Target position
            const targetX = cx + wx + dartOffsetRef.current.x;
            const targetY = cy + wy + dartOffsetRef.current.y;

            // Lerp
            const lerpFactor = clamp(speed * dt, 0, 1);
            flyPosRef.current.x += (targetX - flyPosRef.current.x) * lerpFactor;
            flyPosRef.current.y += (targetY - flyPosRef.current.y) * lerpFactor;

            // Apply
            const angle = Math.atan2(
                targetY - flyPosRef.current.y,
                targetX - flyPosRef.current.x
            ) * (180 / Math.PI);

            fly.style.transform = `translate(${flyPosRef.current.x - 16}px, ${flyPosRef.current.y - 16}px) rotate(${angle}deg)`;

            // Audio
            if (audioRef.current && audioStartedRef.current) {
                audioRef.current.volume = clamp(reduced ? finalAggression * 0.15 : finalAggression * 0.6);
                audioRef.current.playbackRate = 0.8 + finalAggression * 0.6;
            }

            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);

        // ─── Cleanup ───
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(rafRef.current);
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = '';
                audioRef.current = null;
            }
        };
    }, [videoRef, ctaRef, getDistanceToElement]);

    if (!visionConfig.enabled) return null;

    return (
        <img
            ref={flyRef}
            src={visionConfig.flyImage}
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 9999,
                willChange: 'transform',
            }}
        />
    );
}
