import { disclaimer } from '@/lib/config';

interface DisclaimerBlockProps {
    text?: string;
    className?: string;
}

export function DisclaimerBlock({ text, className = '' }: DisclaimerBlockProps) {
    return (
        <div className={`mt-6 px-4 py-3 rounded-lg border border-white/10 bg-white/[0.02] ${className}`}>
            <p className="text-[11px] leading-relaxed text-white/35 italic">
                ⚠️ {text || disclaimer}
            </p>
        </div>
    );
}
