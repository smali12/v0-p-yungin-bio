'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function Bio() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-anton text-4xl sm:text-5xl font-bold text-foreground mb-6">
                About P Yungin
              </h2>
              <p className="text-foreground/70 text-lg mb-6 leading-relaxed">
                P Yungin is a versatile artist known for blending raw emotion with innovative production. With multiple projects including Kamrein, Retaliation, and the acoustic Alone EP, he continues to push creative boundaries while maintaining authenticity.
              </p>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Each release tells a story of growth and artistic evolution. From intimate studio sessions to high-energy performances, P Yungin brings conviction and depth to every project. His visual aesthetic and sonic identity have established him as a rising force in contemporary music.
              </p>
            </div>
            
            <div className="relative h-96 lg:h-full min-h-96">
              <Image
                src="/images/studio-2.jpeg"
                alt="P Yungin in Studio"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { label: 'Projects', value: '5+' },
              { label: 'Streams', value: '100K+' },
              { label: 'Collaborations', value: 'Active' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 border border-border rounded-lg bg-card/50"
              >
                <p className="text-accent text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-foreground/60 text-sm font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
