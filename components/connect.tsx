'use client';

import { motion } from 'framer-motion';

export function Connect() {
  const links = [
    { label: 'Spotify', url: '#' },
    { label: 'Apple Music', url: '#' },
    { label: 'YouTube', url: '#' },
    { label: 'Instagram', url: '#' },
    { label: 'Twitter', url: '#' },
    { label: 'TikTok', url: '#' },
  ];

  return (
    <section id="connect" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-anton text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Connect With P Yungin
          </h2>
          <p className="text-foreground/60 text-lg mb-12 max-w-2xl mx-auto">
            Follow for exclusive content, behind-the-scenes moments, and the latest announcements.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {links.map((link, idx) => (
              <motion.a
                key={idx}
                href={link.url}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="p-4 border border-border rounded-lg hover:border-accent hover:bg-accent/10 transition font-semibold text-foreground"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          <div className="mt-16 p-8 border border-border rounded-lg bg-card/50">
            <h3 className="text-xl font-bold text-foreground mb-4">Business & Inquiries</h3>
            <p className="text-foreground/60 mb-4">
              For features, collaborations, or booking inquiries:
            </p>
            <a href="mailto:contact@example.com" className="text-accent font-semibold hover:underline">
              contact@example.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
