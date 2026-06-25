import { Shield, Zap, Lock, ArrowRight, Clock, Headphones, BadgeCheck, ThumbsUp, Wallet, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHead } from '../components/ui/PageHead';
import { motion } from 'framer-motion';

// Reusable scroll-triggered wrapper
const FadeInUp = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const coreSolutions = [
  {
    icon: <Shield className="h-12 w-12 text-aa-cyan" />,
    title: 'CCTV Surveillance',
    desc: 'High-definition monitoring customized for your premises. Remote viewing and AI analytics.',
  },
  {
    icon: <Zap className="h-12 w-12 text-aa-blue" />,
    title: 'Fire Detection',
    desc: 'Early warning systems to protect lives and property. Integrated smoke and heat sensors.',
  },
  {
    icon: <Lock className="h-12 w-12 text-aa-cyan" />,
    title: 'Burglar Alarms',
    desc: 'State-of-the-art intrusion detection. Motion sensors, glass break detectors, and smart alerts.',
  },
];

const whyChooseUs = [
  {
    icon: <Wallet className="h-8 w-8 text-aa-blue" />,
    title: 'Affordable Prices',
    desc: 'Quality security systems that fit your budget. We offer packages for every price range — no hidden charges.',
  },
  {
    icon: <BadgeCheck className="h-8 w-8 text-aa-cyan" />,
    title: '25 Years of Trust',
    desc: 'Since 2000, we have been securing homes and businesses across the Philippines. Experience you can rely on.',
  },
  {
    icon: <Wrench className="h-8 w-8 text-aa-blue" />,
    title: 'Professional Installation',
    desc: 'Our certified technicians handle everything — from planning to installation. No hassle on your end.',
  },
  {
    icon: <Headphones className="h-8 w-8 text-aa-cyan" />,
    title: 'After-Sales Support',
    desc: 'We don\'t disappear after the sale. Get ongoing technical support and maintenance when you need it.',
  },
  {
    icon: <Clock className="h-8 w-8 text-aa-blue" />,
    title: 'Fast Response Time',
    desc: 'Quick deployment and on-site service. We know security can\'t wait — so neither do we.',
  },
  {
    icon: <ThumbsUp className="h-8 w-8 text-aa-cyan" />,
    title: 'Easy to Use',
    desc: 'Simple systems anyone can operate. We also provide free training so you feel confident with your setup.',
  },
];

const Home = () => {
  return (
    <article className="bg-white min-h-screen">
      <PageHead
        title="AA2000 Security"
        description="Advanced CCTV, Fire Alarms, and Burglar Alarm solutions for home and business. Securing your future with technology."
      />

      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-aa-navy via-aa-navy-light to-aa-blue-dark" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 bg-aa-blue/20 backdrop-blur-sm border border-aa-blue/30 text-aa-cyan text-sm font-semibold rounded-full tracking-wide uppercase">
              25 Years of Excellence
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            Securing Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aa-cyan to-aa-blue">
              Future
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          >
            Advanced CCTV, Fire Alarms, and Intrusion Detection solutions
            tailored for Filipino homes and businesses — trusted since 2000.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
          >
            <Link
              to="/contact"
              className="px-8 py-4 bg-aa-blue text-slate-900 rounded-full font-bold text-lg hover:bg-aa-blue-dark transition-all hover:shadow-lg shadow-aa-blue/30"
            >
              Free Quotation
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-transparent border-2 border-aa-cyan text-aa-cyan rounded-full font-bold text-lg hover:bg-aa-cyan/10 transition-all"
            >
              Free Site Assessment
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            className="w-0.5 h-8 bg-aa-cyan/60 rounded-full"
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* ── Core Solutions ── */}
      <section className="py-20 bg-white-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Solutions</h2>
            <p className="text-slate-600 text-lg">Comprehensive security tailored for every environment.</p>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreSolutions.map((item, index) => (
              <FadeInUp key={index} delay={index * 0.15}>
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl hover:shadow-2xl hover:border-aa-blue/30 transition-all duration-300 h-full">
                  <div className="mb-6 bg-white-light/50 w-20 h-20 rounded-full flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 mb-6">{item.desc}</p>
                  <Link
                    to="/products"
                    className="flex items-center text-aa-blue hover:text-aa-cyan font-semibold transition-colors"
                  >
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-aa-blue/10 text-aa-blue text-sm font-semibold rounded-full mb-4 tracking-wide uppercase">
              Why AA2000?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Us</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              We make security simple, affordable, and stress-free — so you can focus on what matters most.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <FadeInUp key={index} delay={index * 0.1}>
                <motion.div
                  className="group bg-white-light p-7 rounded-2xl border border-slate-200/70 shadow-md hover:shadow-xl hover:border-aa-blue/30 transition-all duration-300 h-full"
                  whileHover={{ y: -4 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-5 shadow-sm border border-slate-200/60 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              </FadeInUp>
            ))}
          </div>

          {/* CTA below Why Choose Us */}
          <FadeInUp delay={0.3} className="text-center mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-aa-blue text-slate-900 rounded-full font-bold text-lg hover:bg-aa-blue-dark transition-all shadow-lg shadow-aa-blue/20 hover:shadow-aa-blue/40"
            >
              Get a Free Quote <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="text-slate-500 text-sm mt-3">No commitment. No hidden fees. 100% free consultation.</p>
          </FadeInUp>
        </div>
      </section>

      {/* ── Promo Code Banner ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-aa-blue/10 skew-y-3 transform origin-bottom-left" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInUp>
            <div className="bg-gradient-to-r from-aa-blue-dark to-aa-navy p-12 rounded-3xl border border-aa-blue/20 shadow-2xl flex flex-col md:flex-row items-center justify-between">
              <div className="mb-8 md:mb-0 md:mr-8 text-center md:text-left">
                <h2 className="text-3xl font-bold text-white mb-4">Have a Promo Code?</h2>
                <p className="text-white text-lg max-w-xl">
                  Redeem special discount codes from our partners and content creators to get exclusive deals on our security packages.
                </p>
              </div>
              <Link
                to="/redeem"
                className="px-8 py-4 bg-white text-aa-navy-light rounded-full font-bold text-lg hover:bg-aa-cyan hover:text-aa-navy transition-all shadow-lg transform hover:scale-105 whitespace-nowrap"
              >
                Redeem Now
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </article>
  );
};

export default Home;
