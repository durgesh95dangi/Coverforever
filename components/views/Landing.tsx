import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  CheckCircle,
  ArrowRight,
  Briefcase,
  Layers,
  Zap,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: "easeOut" } as const
};

const Landing: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Will the letters sound like AI?",
      a: "Not at all. The AI analyzes your specific portfolio and experience to weave in personal details, making each letter feel handcrafted and unique to you."
    },
    {
      q: "Is my data secure?",
      a: "Yes. We only use your profile information to generate content. We do not sell or share your personal data with third parties."
    },
    {
      q: "Can I use this for email outreach?",
      a: "Absolutely. Paste any client email or project brief into the job description field, and CoverCraft will draft a perfect cold outreach message."
    },
    {
      q: "Do I need a credit card?",
      a: "No. You can get started and generate your first cover letters completely free. No credit card required."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">CoverCraft</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">How it works</a>
            <a href="#faq" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">FAQ</a>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/auth"
              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 hover:scale-105 transition-all shadow-sm"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-50 border border-gray-100 mb-8">
              <span className="flex h-2 w-2 relative mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-600">Now available for all freelancers</span>
            </div>
          </motion.div>

          <motion.h1
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-[1.1]"
          >
            Win more jobs with <br className="hidden md:block" />
            <span className="text-gray-500">personalized</span> proposals.
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Stop sending generic cover letters. CoverCraft analyzes your unique portfolio and the job description to craft highly tailored, human-sounding proposals in seconds.
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/auth"
              className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold text-lg hover:scale-105 transition-all shadow-lg shadow-gray-200 flex items-center justify-center space-x-2"
            >
              <span>Draft Your First Letter</span>
              <ArrowRight className="w-5 h-5 opacity-70" />
            </Link>
          </motion.div>

          {/* Social Proof / Trust */}
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
            className="mt-16 pt-8 border-t border-gray-50"
          >
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Optimized for</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale transition-opacity hover:opacity-100">
              {/* Simple text representations or placeholders for logos to keep it minimal */}
              <span className="text-xl font-bold text-gray-800">Upwork</span>
              <span className="text-xl font-bold text-gray-800">Fiverr</span>
              <span className="text-xl font-bold text-gray-800">Toptal</span>
              <span className="text-xl font-bold text-gray-800">Freelancer</span>
              <span className="text-xl font-bold text-gray-800">LinkedIn</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why top freelancers use CoverCraft</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Build trust instantly by showing clients you understand their needs and have the right experience.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Layers,
                title: "Contextual Matching",
                desc: "We don't just write generic fluff. The AI picks specific projects from your portfolio that match the client's requirements."
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Generate a polished, ready-to-send draft in under 5 seconds. Spend your time doing work, not pitching for it."
              },
              {
                icon: Briefcase,
                title: "Portfolio Integration",
                desc: "Add your case studies once. We automatically reference the most relevant ones for every new proposal you create."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 text-gray-900">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works / Value */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="space-y-12">
                {[
                  {
                    step: "01",
                    title: "Add your projects",
                    desc: "Input your skills, past projects, and experience snippets. This creates your unique professional DNA."
                  },
                  {
                    step: "02",
                    title: "Paste the job",
                    desc: "Copy the job description from Upwork, an email, or LinkedIn. We analyze the client's tone and needs."
                  },
                  {
                    step: "03",
                    title: "Get your letter",
                    desc: "Receive a personalized cover letter that bridges the gap between their problem and your solution."
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6"
                  >
                    <span className="text-sm font-bold text-gray-300 select-none pt-1">{item.step}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2 bg-gray-50 rounded-3xl p-8 border border-gray-100 relative overflow-hidden h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gray-100/50 pattern-grid-lg opacity-20"></div>
              {/* Abstract Mock UI */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-4"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gray-100"></div>
                  <div>
                    <div className="h-3 w-24 bg-gray-200 rounded mb-2"></div>
                    <div className="h-2 w-16 bg-gray-100 rounded"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-gray-100 rounded"></div>
                  <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                  <div className="h-2 w-4/6 bg-gray-100 rounded"></div>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-50">
                  <div className="h-20 bg-indigo-50/50 rounded-xl border border-indigo-50 p-3 flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-indigo-500 mt-0.5" />
                    <div className="space-y-2 flex-1">
                      <div className="h-2 w-3/4 bg-indigo-100/50 rounded"></div>
                      <div className="h-2 w-1/2 bg-indigo-100/50 rounded"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-gray-900 pr-8">{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-gray-500 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gray-900 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gray-800 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-50"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">Ready to upgrade your proposals?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join freelancers who are winning more jobs with personalized, data-driven cover letters.</p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/auth"
                className="px-10 py-4 bg-white text-gray-900 font-bold rounded-xl hover:scale-105 transition-transform shadow-xl"
              >
                Start Writing for Free
              </Link>
            </div>
            <p className="mt-6 text-sm text-gray-500">No credit card required. Free forever plan available.</p>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm">© {new Date().getFullYear()} CoverCraft AI. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default Landing;
