'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';

const products = [
  {
    id: 1,
    name: 'RETALIATION TEE',
    price: 45,
    image: '/images/album-retaliation.jpg',
    category: 'Apparel',
    soldOut: false,
  },
  {
    id: 2,
    name: 'PY LOGO HOODIE',
    price: 85,
    image: '/images/portrait-1.jpeg',
    category: 'Apparel',
    soldOut: false,
  },
  {
    id: 3,
    name: 'KAMREIN VINYL',
    price: 35,
    image: '/images/album-kamrein.jpg',
    category: 'Music',
    soldOut: true,
  },
  {
    id: 4,
    name: 'STREET TEE BLACK',
    price: 40,
    image: '/images/studio-4.jpeg',
    category: 'Apparel',
    soldOut: false,
  },
  {
    id: 5,
    name: 'ALONE EP POSTER',
    price: 25,
    image: '/images/album-alone-ep.jpg',
    category: 'Accessories',
    soldOut: false,
  },
  {
    id: 6,
    name: 'PY CAP',
    price: 35,
    image: '/images/studio-1.jpeg',
    category: 'Accessories',
    soldOut: false,
  },
];

export default function ShopPage() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      <Nav />
      
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Hero */}
      <section className="pt-24 md:pt-28 lg:pt-36 pb-12 md:pb-16 px-6 md:px-8 lg:px-20 border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#8B0000]" />
        
        {/* Large transparent logo */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.04] pointer-events-none">
          <Image src="/images/py-logo.png" alt="" width={700} height={700} className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] lg:w-[700px] lg:h-[700px] object-contain" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="tape-label mb-6 inline-block">Official Merch</span>
          
          <h1 
            className="font-display text-white leading-none mb-6 glitch"
            data-text="SHOP"
            style={{ fontSize: 'clamp(4rem, 12vw, 10rem)' }}
          >
            SHOP
          </h1>
          
          <p className="text-white/50 text-base max-w-lg">
            Official P Yungin merchandise. Limited drops. Straight from the source.
          </p>
        </motion.div>
      </section>

      {/* Filter bar */}
      <div className="border-b border-white/10 px-6 md:px-8 lg:px-20 py-4 flex items-center justify-between overflow-x-auto">
        <div className="flex items-center gap-4 md:gap-8">
          {['ALL', 'APPAREL', 'MUSIC', 'ACCESSORIES'].map((cat, i) => (
            <button
              key={cat}
              className={`text-[11px] tracking-[0.25em] font-bold uppercase transition-colors whitespace-nowrap ${
                i === 0 ? 'text-[#C9A84C]' : 'text-white/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-white/30 text-[10px] tracking-[0.2em] font-bold uppercase hidden sm:block">
          {products.length} Items
        </span>
      </div>

      {/* Products grid */}
      <section className="px-6 md:px-8 lg:px-20 py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group"
            >
              {/* Product image */}
              <div className="relative aspect-square mb-3 md:mb-6 overflow-hidden bg-[#111]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Scan lines */}
                <div className="absolute inset-0 scan-lines opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                
                {/* Sold out overlay */}
                {product.soldOut && (
                  <div className="absolute inset-0 bg-[#0a0a0a]/80 flex items-center justify-center">
                    <span className="text-white/60 text-sm tracking-[0.3em] font-bold uppercase">Sold Out</span>
                  </div>
                )}

                {/* Quick add button */}
                {!product.soldOut && (
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-full rough-edge bg-[#8B0000] text-white text-[10px] tracking-[0.2em] font-bold py-3 hover:bg-[#a00000] transition-colors">
                      ADD TO CART
                    </button>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#0a0a0a]/80 text-white/60 text-[9px] tracking-[0.2em] font-bold px-3 py-1 uppercase">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product info */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                <div>
                  <h3 className="font-display text-white text-sm md:text-lg tracking-wide mb-0.5 md:mb-1">{product.name}</h3>
                  <p className="text-white/40 text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] uppercase font-bold">{product.category}</p>
                </div>
                <p className="text-[#C9A84C] font-display text-base md:text-xl">${product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter section */}
      <section className="border-t border-white/10 px-6 md:px-8 lg:px-20 py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="tape-label mb-6 inline-block">Stay Updated</span>
          <h2 className="font-display text-white text-3xl lg:text-4xl mb-6">GET FIRST ACCESS</h2>
          <p className="text-white/50 text-sm mb-8">
            Be the first to know about new drops, exclusive merch, and limited releases.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="flex-1 bg-[#111] border border-white/20 text-white text-[11px] tracking-[0.15em] px-6 py-4 placeholder:text-white/30 focus:outline-none focus:border-[#C9A84C]"
            />
            <button className="rough-edge bg-[#8B0000] text-white text-[11px] tracking-[0.2em] font-bold px-8 py-4 hover:bg-[#a00000] transition-colors">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
