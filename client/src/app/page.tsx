'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageSquare, Shield, Zap, Globe, Users, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen gradient-bg text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">SyncWave</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <Link href="#features" className="hover:text-white transition-colors">Features</Link>
              <Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link>
              <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
              <Link href="/register" className="bg-primary hover:bg-primary/90 px-5 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-primary/25">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 rounded-full border border-primary/20">
              Introducing SyncWave 2.0
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Scalable Real-Time <br />
              <span className="gradient-text">Communication.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
              Experience the next generation of team collaboration. Secure, lightning-fast, and built for modern distributed teams.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all group">
                Start Chatting Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#demo" className="w-full sm:w-auto glass px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
                View Live Demo
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="glass-card p-2 rounded-[2rem] max-w-5xl mx-auto shadow-2xl overflow-hidden">
               <div className="bg-slate-900/50 rounded-[1.5rem] aspect-video flex items-center justify-center border border-white/5 relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="z-10 text-center">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20 group-hover:scale-110 transition-transform cursor-pointer">
                      <Zap className="w-10 h-10 text-white fill-white" />
                    </div>
                    <p className="font-semibold text-white/80">Premium Dashboard Preview</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 bg-black/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need to <span className="text-primary">scale</span>.</h2>
            <p className="text-slate-400">Built on modern architecture for the most demanding workloads.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <MessageSquare />, title: "Real-time Messaging", desc: "Instant message delivery powered by Socket.IO and Redis Pub/Sub." },
              { icon: <Shield />, title: "End-to-End Security", desc: "Enterprise-grade encryption and secure authentication with JWT & OAuth." },
              { icon: <Zap />, title: "Low Latency", desc: "Optimized backend for sub-100ms response times globally." },
              { icon: <Globe />, title: "Distributed Arch", desc: "Scalable stateless backend ready for Kubernetes and multi-region deployment." },
              { icon: <Users />, title: "Group Collaboration", desc: "Advanced room management, roles, and real-time presence tracking." },
              { icon: <MessageSquare />, title: "Media Sharing", desc: "Fast and secure file sharing integrated with Cloudinary/S3." },
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Tailored <span className="text-primary">Solutions</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12">Whether you are a startup or an enterprise, SyncWave provides the infrastructure you need to keep your team connected.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-4">For Startups</h3>
              <p className="text-sm text-slate-400">Quick setup, free tier, and easy scaling as you grow. Focus on building your product while we handle the communication.</p>
            </div>
            <div className="glass-card">
              <h3 className="text-xl font-bold mb-4">For Enterprise</h3>
              <p className="text-sm text-slate-400">Advanced security, custom integrations, and dedicated support. 99.9% uptime SLA and multi-region deployment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-black/40">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Simple <span className="text-primary">Pricing</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card border-none">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <p className="text-4xl font-extrabold mb-6">$0</p>
              <ul className="text-sm text-slate-400 space-y-4 mb-8 text-left">
                <li>• 10,000 Messages</li>
                <li>• 5 Group Rooms</li>
                <li>• Standard Support</li>
              </ul>
              <button className="w-full glass py-3 rounded-xl font-bold hover:bg-white/10 transition-all">Get Started</button>
            </div>
            <div className="glass-card border-primary/50 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Popular</div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-4xl font-extrabold mb-6">$19</p>
              <ul className="text-sm text-slate-400 space-y-4 mb-8 text-left">
                <li>• Unlimited Messages</li>
                <li>• Unlimited Rooms</li>
                <li>• Priority Support</li>
              </ul>
              <button className="w-full bg-primary py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">Upgrade Now</button>
            </div>
            <div className="glass-card border-none">
              <h3 className="text-xl font-bold mb-2">Enterprise</h3>
              <p className="text-4xl font-extrabold mb-6">Custom</p>
              <ul className="text-sm text-slate-400 space-y-4 mb-8 text-left">
                <li>• Dedicated Server</li>
                <li>• Custom Auth</li>
                <li>• 24/7 Support</li>
              </ul>
              <button className="w-full glass py-3 rounded-xl font-bold hover:bg-white/10 transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-4 text-center text-slate-500 text-sm">
        <p>&copy; 2024 SyncWave Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
