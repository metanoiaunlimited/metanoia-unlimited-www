'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { mockProducts } from '@/lib/config';

interface Product {
    id: string;
    title: string;
    price: string;
    image: string;
    tag: string;
}

export function ShopifyInventoryGrid({ products }: { products?: Product[] }) {
    const items = products && products.length > 0 ? products : mockProducts;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product, i) => (
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="group glass rounded-2xl overflow-hidden hover:glow-cyan transition-all duration-300"
                >
                    {/* Product image */}
                    <div className="relative h-56 bg-gradient-to-br from-mu-purple/20 to-mu-cyan/10 flex items-center justify-center overflow-hidden">
                        {product.image ? (
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <span className="text-6xl opacity-40">🛍️</span>
                        )}
                        {product.tag && (
                            <span className="absolute top-3 right-3 px-3 py-1 text-[10px] font-display font-bold uppercase tracking-wider bg-mu-amber text-black rounded-full">
                                {product.tag}
                            </span>
                        )}
                    </div>

                    {/* Product info */}
                    <div className="p-5">
                        <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-2">
                            {product.title}
                        </h3>
                        <div className="flex items-center justify-between">
                            <span className="text-mu-cyan font-bold text-lg">
                                {product.price.startsWith('$') ? product.price : `$${product.price}`}
                            </span>
                            <button className="px-4 py-2 text-xs font-display font-bold tracking-wider rounded-lg bg-mu-purple/20 text-mu-violet border border-mu-violet/30 hover:bg-mu-purple/30 hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all">
                                View
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
