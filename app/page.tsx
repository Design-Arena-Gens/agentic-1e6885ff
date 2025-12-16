'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <main className="min-h-screen bg-void-black overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass glass-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter"
          >
            <span className="text-prism-yellow">◆</span> PRISM
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-prism-yellow text-void-black px-6 py-2.5 rounded-full font-semibold text-sm hover:glow-yellow transition-all"
          >
            Join Waitlist
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-block">
              <div className="glass glass-border px-4 py-2 rounded-full inline-flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-cyber-cyan rounded-full animate-pulse"></span>
                <span className="text-zinc-400 text-sm">AI-Powered Recognition</span>
              </div>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none"
            >
              Share Your
              <br />
              <span className="text-gradient">Moments</span>
              <br />
              Intelligently
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Prism uses advanced AI to automatically organize, tag, and share your photos with the right people. Face recognition that actually works.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-80 bg-deep-surface glass-border px-6 py-4 rounded-full text-white placeholder-zinc-400 focus:outline-none focus:border-prism-yellow/50 transition-all"
              />
              <button className="w-full sm:w-auto bg-prism-yellow text-void-black px-8 py-4 rounded-full font-semibold hover:glow-yellow transition-all whitespace-nowrap">
                Get Early Access
              </button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-center gap-8 pt-8 text-sm text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-neon-pink rounded-full"></div>
                <span>Face ID Technology</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyber-cyan rounded-full"></div>
                <span>Smart Albums</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-prism-yellow rounded-full"></div>
                <span>Auto-Tagging</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="relative w-full max-w-4xl mx-auto aspect-video glass glass-border rounded-2xl overflow-hidden">
              {/* Simulated Photo Grid */}
              <div className="absolute inset-0 grid grid-cols-4 gap-4 p-8">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + (i * 0.1) }}
                    className="aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-void-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Face Recognition Indicator */}
                    {i % 3 === 0 && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1 + (i * 0.1) }}
                        className="absolute top-2 right-2 w-6 h-6 border-2 border-neon-pink rounded-full flex items-center justify-center"
                      >
                        <div className="w-2 h-2 bg-neon-pink rounded-full"></div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* AI Processing Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ delay: 1.5, duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="absolute inset-0 border-2 border-cyber-cyan rounded-2xl pointer-events-none"
              >
                <div className="absolute top-4 left-4 flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                  <div className="w-2 h-2 bg-cyber-cyan rounded-full animate-pulse"></div>
                  <span className="text-cyber-cyan text-xs font-semibold">AI Processing</span>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-prism-yellow/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-neon-pink/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Intelligence Built In
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Powered by cutting-edge AI that learns and adapts to how you share
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '👤',
                title: 'Face Recognition',
                description: 'Automatically detect and tag people in your photos. Share group photos with everyone instantly.',
                color: 'neon-pink'
              },
              {
                icon: '🧠',
                title: 'Smart Organization',
                description: 'AI-powered albums that create themselves. Photos organized by event, location, and people.',
                color: 'cyber-cyan'
              },
              {
                icon: '⚡',
                title: 'Instant Sharing',
                description: 'One tap to share photos with the right people. Privacy-first with end-to-end encryption.',
                color: 'prism-yellow'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="glass glass-border rounded-2xl p-8 hover:border-white/20 transition-all cursor-pointer group"
              >
                <div className={`text-6xl mb-6 inline-block group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass glass-border rounded-2xl p-12"
          >
            <div className="grid md:grid-cols-3 gap-12 text-center">
              {[
                { number: '99.8%', label: 'Recognition Accuracy' },
                { number: '<0.3s', label: 'Processing Time' },
                { number: '10M+', label: 'Photos Analyzed' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-5xl md:text-6xl font-bold mb-2 text-prism-yellow">
                    {stat.number}
                  </div>
                  <div className="text-zinc-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Effortless Sharing
            </h2>
            <p className="text-zinc-400 text-lg">Three steps to intelligent photo sharing</p>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                step: '01',
                title: 'Upload & Analyze',
                description: 'Drop your photos. Our AI instantly detects faces, objects, and contexts.',
                color: 'neon-pink'
              },
              {
                step: '02',
                title: 'Smart Grouping',
                description: 'Photos automatically organize into albums by event, people, and location.',
                color: 'cyber-cyan'
              },
              {
                step: '03',
                title: 'One-Tap Share',
                description: 'Share albums with everyone in them. Prism handles the distribution.',
                color: 'prism-yellow'
              }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass glass-border rounded-2xl p-10 flex flex-col md:flex-row items-center gap-8"
              >
                <div className={`text-8xl font-bold text-${step.color} opacity-20 min-w-fit`}>
                  {step.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-zinc-400 text-lg">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-32 px-6 bg-deep-surface">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 bg-prism-yellow/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-4xl">🔒</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
              Privacy First, Always
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Your photos are encrypted end-to-end. Face data is processed on-device when possible.
              You own your data—we never sell it or train public models on it.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {['End-to-End Encryption', 'GDPR Compliant', 'On-Device Processing', 'Zero Data Selling'].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass glass-border px-4 py-2 rounded-full"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center glass glass-border rounded-2xl p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-prism-yellow/5 via-transparent to-neon-pink/5"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Ready to Transform
              <br />
              Your Photo Sharing?
            </h2>
            <p className="text-zinc-400 text-lg mb-10">
              Join the waitlist and be among the first to experience intelligent photo sharing
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full sm:w-96 bg-deep-surface glass-border px-6 py-4 rounded-full text-white placeholder-zinc-400 focus:outline-none focus:border-prism-yellow/50 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-prism-yellow text-void-black px-10 py-4 rounded-full font-semibold hover:glow-yellow transition-all whitespace-nowrap"
              >
                Join Waitlist
              </motion.button>
            </div>
            <p className="text-zinc-400 text-sm mt-6">
              No credit card required • Early access perks • Cancel anytime
            </p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold tracking-tighter">
              <span className="text-prism-yellow">◆</span> PRISM
            </div>
            <div className="flex gap-8 text-sm text-zinc-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Docs</a>
            </div>
            <div className="text-sm text-zinc-400">
              © 2024 Prism AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
