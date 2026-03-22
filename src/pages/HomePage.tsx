import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Star, Shield, Zap, Users, Phone, ChevronRight } from 'lucide-react';
import { mockDinosaurs, mockCategories, mockTestimonials } from '../data/mockData';
import { DinoCard } from '../components/DinoCard';
import { StarRating } from '../components/StarRating';
import { InquiryModal } from '../components/InquiryModal';
import { SEOHead } from '../components/SEOHead';
import type { Dinosaur } from '../types';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const TYPEWRITER_TEXT = 'Prehistoric';
const TYPEWRITER_DELAY = 800; // ms before typing starts
const TYPEWRITER_SPEED = 80; // ms per character

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);
  const [typedText, setTypedText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;
    let charIndex = 0;

    timeout = setTimeout(() => {
      interval = setInterval(() => {
        charIndex++;
        setTypedText(TYPEWRITER_TEXT.slice(0, charIndex));
        if (charIndex === TYPEWRITER_TEXT.length) {
          clearInterval(interval);
        }
      }, TYPEWRITER_SPEED);
    }, TYPEWRITER_DELAY);

    // Cursor blink
    const cursorInterval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      clearInterval(cursorInterval);
    };
  }, []);

  const featuredDinos = mockDinosaurs.filter((d) => d.isFeatured).slice(0, 6);

  const handleQuote = (dino: Dinosaur) => {
    setSelectedDino(dino);
    setModalOpen(true);
  };

  return (
    <>
      <SEOHead />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/50 to-primary-dark/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-white/90 text-sm font-medium mb-6"
          >
            <Star size={14} className="fill-amber-400 text-amber-400" />
            Trusted by 500+ events worldwide
          </motion.div>

          <motion.h1
            {...fadeInUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          >
            Make Your Event
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-green-300">
              {typedText}
            </span>
            <span
              className="inline-block w-[3px] h-[0.85em] bg-green-300 align-middle ml-1 rounded-sm"
              style={{ opacity: cursorVisible ? 1 : 0, transition: 'opacity 0.1s' }}
            />
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8"
          >
            Rent real-life animatronic dinosaurs for your corporate events, birthday parties, festivals and film productions. Professional handlers included.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-mid text-white px-8 py-3.5 rounded-btn font-bold text-base transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Browse Catalog
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-btn font-bold text-base transition-all"
            >
              <Phone size={18} />
              Get a Quote
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mt-16"
          >
            {[
              { value: '500+', label: 'Events' },
              { value: '12', label: 'Species' },
              { value: '5★', label: 'Rating' },
              { value: '100%', label: 'Safe' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-white">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                Explore by Type
              </p>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Find Your Perfect Dinosaur</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                From terrifying carnivores to gentle giants, we have the perfect prehistoric creature for every occasion.
              </p>
            </div>
          </SectionReveal>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            {mockCategories.map((cat) => (
              <motion.div key={cat.id} variants={fadeInUp}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group relative overflow-hidden rounded-card bg-white shadow-card hover:shadow-card-hover transition-all duration-300 block"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <h3 className="font-bold text-base leading-tight">{cat.name}</h3>
                    <p className="text-white/70 text-xs mt-0.5">{cat.count} dinosaurs</p>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight size={14} className="text-white" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED DINOSAURS */}
      <section className="py-20 bg-bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                Our Stars
              </p>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Featured Dinosaurs</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Our most popular and spectacular creatures, ready to make your event unforgettable.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDinos.map((dino, i) => (
              <motion.div
                key={dino.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <DinoCard dinosaur={dino} onQuote={handleQuote} />
              </motion.div>
            ))}
          </div>

          <SectionReveal className="text-center mt-10">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-btn font-bold transition-all"
            >
              View All Dinosaurs
              <ArrowRight size={18} />
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-14">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                Simple Process
              </p>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">How It Works</h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Getting a dinosaur for your event is simpler than you think.
              </p>
            </div>
          </SectionReveal>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                step: '01',
                icon: <Star size={28} />,
                title: 'Browse the Catalog',
                desc: 'Explore our 12+ species and find the perfect dinosaur for your event type and budget.',
              },
              {
                step: '02',
                icon: <Phone size={28} />,
                title: 'Submit an Inquiry',
                desc: 'Fill in your event details. Our team responds within 24 hours with a custom quote.',
              },
              {
                step: '03',
                icon: <Shield size={28} />,
                title: 'Confirm & Prepare',
                desc: 'We handle logistics, safety briefings, and all venue requirements.',
              },
              {
                step: '04',
                icon: <Zap size={28} />,
                title: 'Wow Your Guests',
                desc: 'Our handlers bring the magic. Sit back and enjoy the prehistoric spectacle.',
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} className="text-center">
                <div className="relative inline-flex">
                  <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center text-primary mb-4">
                    {item.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                Social Proof
              </p>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">What Our Clients Say</h2>
              <div className="flex justify-center mb-2">
                <StarRating rating={5} size={22} />
              </div>
              <p className="text-gray-500">Over 500 five-star experiences</p>
            </div>
          </SectionReveal>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {mockTestimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                className="bg-white rounded-card shadow-card p-6 flex flex-col"
              >
                <StarRating rating={t.rating} size={16} className="mb-4" />
                <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">
                  "{t.content}"
                </p>
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <p className="font-semibold text-gray-900 text-sm">{t.customerName}</p>
                  <p className="text-gray-400 text-xs">{t.customerRole}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Shield size={28} />, label: 'Safety Certified', sub: 'ISO 9001 compliant' },
              { icon: <Users size={28} />, label: 'Expert Handlers', sub: 'Trained professionals' },
              { icon: <Zap size={28} />, label: '24/7 Support', sub: 'Always available' },
              { icon: <Star size={28} />, label: 'Satisfaction', sub: '100% guaranteed' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <div className="text-primary">{item.icon}</div>
                <div className="font-bold text-gray-900 text-sm">{item.label}</div>
                <div className="text-gray-400 text-xs">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-dark via-primary to-primary-mid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <SectionReveal>
            <span className="text-5xl mb-4 block">🦖</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Ready to Go Prehistoric?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join over 500 events that made history with DinoRental. Your guests will talk about it for years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-primary-light px-8 py-3.5 rounded-btn font-bold transition-all hover:shadow-lg"
              >
                Browse Dinosaurs
                <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-amber-600 text-white px-8 py-3.5 rounded-btn font-bold transition-all"
              >
                <Phone size={18} />
                Get a Quote
              </button>
            </div>
          </SectionReveal>
        </div>
      </section>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedDino(null); }}
        dinosaurId={selectedDino?.id}
        dinosaurName={selectedDino?.name}
      />
    </>
  );
}
