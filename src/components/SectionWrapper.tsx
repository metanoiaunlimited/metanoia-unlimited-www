'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionWrapperProps {
    children: ReactNode;
    id?: string;
    className?: string;
    narrow?: boolean;
}

export function SectionWrapper({ children, id, className = '', narrow }: SectionWrapperProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`relative py-20 sm:py-28 px-4 sm:px-6 ${narrow ? 'max-w-4xl' : 'max-w-7xl'} mx-auto ${className}`}
        >
            {children}
        </motion.section>
    );
}
