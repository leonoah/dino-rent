import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionConfig,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Star, Shield, Zap, Users, Phone, ChevronRight } from 'lucide-react';
import { mockDinosaurs, mockCategories, mockTestimonials } from '../data/mockData';
import { DinoCard } from '../components/DinoCard';
import { StarRating } from '../components/StarRating';
import { InquiryModal } from '../components/InquiryModal';
import { SEOHead } from '../components/SEOHead';
import { cn } from '../lib/utils';
import type { Dinosaur } from '../types';

// ─── Constants ────────────────────────────────────────────────────────────────

const EASE = [0.33, 1, 0.68, 1] as const;
const TYPEWRITER_TEXT = 'Prehistoric';
const TYPEWRITER_DELAY = 800;
const TYPEWRITER_SPEED = 80;

// ─── MaskReveal — clip-path sweep animation for images ───────────────────────

function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const shouldReduce = useReducedMotion();

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        initial={shouldReduce ? { opacity: 0 } : { clipPath: 'inset(0 100% 0 0)' }}
        animate={
          inView
            ? shouldReduce
              ? { opacity: 1 }
              : { clipPath: 'inset(0 0% 0 0)' }
            : {}
        }
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─── FadeIn — simple scroll-triggered fade + lift ────────────────────────────

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── WipeButton — background wipe on hover ───────────────────────────────────

const MotionLink = motion(Link);

function WipeButton({
  children,
  to,
  onClick,
  className,
  wipeColor = 'bg-black/20',
  disabled,
}: {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
  wipeColor?: string;
  disabled?: boolean;
}) {
  const overlay = (
    <motion.span
      aria-hidden
      className={cn('absolute inset-0', wipeColor)}
      variants={{ initial: { x: '-101%' }, hover: { x: '0%' } }}
      transition={{ duration: 0.38, ease: EASE }}
    />
  );

  const inner = (
    <>
      {overlay}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <MotionLink
        to={to}
        whileHover="hover"
        initial="initial"
        className={cn('relative overflow-hidden inline-flex items-center justify-center', className)}
      >
        {inner}
      </MotionLink>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover="hover"
      initial="initial"
      className={cn('relative overflow-hidden inline-flex items-center justify-center', className)}
    >
      {inner}
    </motion.button>
  );
}

// ─── HowStep — sticky-pin driven step reveal ─────────────────────────────────

function HowStep({
  step,
  title,
  desc,
  icon,
  index,
  progress,
}: {
  step: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * 0.22;
  const end = start + 0.16;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [36, 0]);

  return (
    <motion.div style={{ opacity, y }} className="flex flex-col items-center text-center px-4">
      <div className="relative mb-5">
        <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center text-primary">
          {icon}
        </div>
        <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
          {step}
        </span>
      </div>
      <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">{desc}</p>
    </motion.div>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);
  const [typedText, setTypedText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  // Hero parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(heroProgress, [0, 1], ['0%', '28%']);
  const heroTextY = useTransform(heroProgress, [0, 1], ['0%', '-18%']);
  const heroOpacity = useTransform(heroProgress, [0, 0.75], [1, 0]);

  // Sticky How It Works
  const howRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: howProgress } = useScroll({
    target: howRef,
    offset: ['start start', 'end end'],
  });

  // Typewriter
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;
    let charIndex = 0;

    timeout = setTimeout(() => {
      interval = setInterval(() => {
        charIndex++;
        setTypedText(TYPEWRITER_TEXT.slice(0, charIndex));
        if (charIndex === TYPEWRITER_TEXT.length) clearInterval(interval);
      }, TYPEWRITER_SPEED);
    }, TYPEWRITER_DELAY);

    const cursorInterval = setInterval(() => setCursorVisible((v) => !v), 530);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      clearInterval(cursorInterval);
    };
  }, []);

  const featuredDinos = mockDinosaurs.filter((d) => d.isFeatured).slice(0, 6);

  const howSteps = [
    { step: '01', icon: <Star size={28} />, title: 'Browse the Catalog', desc: 'Explore our 12+ species and find the perfect dinosaur for your event type and budget.' },
    { step: '02', icon: <Phone size={28} />, title: 'Submit an Inquiry', desc: 'Fill in your event details. Our team responds within 24 hours with a custom quote.' },
    { step: '03', icon: <Shield size={28} />, title: 'Confirm & Prepare', desc: 'We handle logistics, safety briefings, and all venue requirements.' },
    { step: '04', icon: <Zap size={28} />, title: 'Wow Your Guests', desc: 'Our handlers bring the magic. Sit back and enjoy the prehistoric spectacle.' },
  ];

  return (
    <MotionConfig transition={{ ease: EASE, duration: 0.6 }}>
      <SEOHead />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax background */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')`,
            y: bgY,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/55 to-primary-dark/65" />

        {/* Content — parallax lift + fade out on scroll */}
        <motion.div
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center"
          style={{ y: heroTextY, opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-white/90 text-sm font-medium mb-6"
          >
            <Star size={14} className="fill-amber-400 text-amber-400" />
            Trusted by 500+ events worldwide
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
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
            <WipeButton
              to="/catalog"
              wipeColor="bg-primary-mid"
              className="bg-primary text-white px-8 py-3.5 rounded-btn font-bold text-base"
            >
              Browse Catalog
              <ArrowRight size={18} />
            </WipeButton>
            <WipeButton
              to="/contact"
              wipeColor="bg-white/20"
              className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-btn font-bold text-base"
            >
              <Phone size={18} />
              Get a Quote
            </WipeButton>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-10 mt-16"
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
        </motion.div>

        {/* Scroll indicator — fades with hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ opacity: heroOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Explore by Type
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Find Your Perfect Dinosaur
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              From terrifying carnivores to gentle giants, we have the perfect prehistoric creature for every occasion.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
            {mockCategories.map((cat, i) => (
              <FadeIn key={cat.id} delay={i * 0.07}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group relative overflow-hidden rounded-card block shadow-card hover:shadow-card-hover transition-shadow duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    {/* Mask reveal on image */}
                    <MaskReveal delay={i * 0.08 + 0.1}>
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </MaskReveal>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <h3 className="font-bold text-base leading-tight">{cat.name}</h3>
                    <p className="text-white/70 text-xs mt-0.5">{cat.count} dinosaurs</p>
                  </div>

                  <motion.div
                    className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-1.5"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight size={14} className="text-white" />
                  </motion.div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED DINOSAURS ─────────────────────────────── */}
      <section className="py-28 bg-bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Our Stars
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Featured Dinosaurs
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Our most popular and spectacular creatures, ready to make your event unforgettable.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredDinos.map((dino, i) => (
              <FadeIn key={dino.id} delay={i * 0.08}>
                <DinoCard
                  dinosaur={dino}
                  onQuote={(d) => {
                    setSelectedDino(d);
                    setModalOpen(true);
                  }}
                />
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <WipeButton
              to="/catalog"
              wipeColor="bg-primary"
              className="border-2 border-primary text-primary hover:text-white px-8 py-3 rounded-btn font-bold transition-colors duration-300"
            >
              View All Dinosaurs
              <ArrowRight size={18} />
            </WipeButton>
          </FadeIn>
        </div>
      </section>

      {/* ── HOW IT WORKS — Sticky Pin (desktop) ────────────── */}
      <div ref={howRef} className="relative hidden md:block bg-white" style={{ height: '320vh' }}>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
          <FadeIn className="text-center mb-16 px-4">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Simple Process
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              Getting a dinosaur for your event is simpler than you think.
            </p>
          </FadeIn>

          <div className="grid grid-cols-4 gap-8 max-w-5xl w-full px-8">
            {howSteps.map((s, i) => (
              <HowStep key={s.step} {...s} index={i} progress={howProgress} />
            ))}
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS — Mobile scroll reveal ────────────── */}
      <section className="md:hidden py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <FadeIn className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</p>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">How It Works</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {howSteps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1} className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center text-primary">
                    {s.icon}
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1.5">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────── */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Social Proof</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <div className="flex justify-center mb-3">
              <StarRating rating={5} size={22} />
            </div>
            <p className="text-gray-500">Over 500 five-star experiences</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {mockTestimonials.map((t, i) => (
              <FadeIn key={t.id} delay={i * 0.1}>
                <div className="bg-white rounded-card shadow-card p-7 flex flex-col h-full">
                  <StarRating rating={t.rating} size={16} className="mb-4" />
                  <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">
                    "{t.content}"
                  </p>
                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">{t.customerName}</p>
                    <p className="text-gray-400 text-xs">{t.customerRole}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ───────────────────────────────────── */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Shield size={28} />, label: 'Safety Certified', sub: 'ISO 9001 compliant' },
              { icon: <Users size={28} />, label: 'Expert Handlers', sub: 'Trained professionals' },
              { icon: <Zap size={28} />, label: '24/7 Support', sub: 'Always available' },
              { icon: <Star size={28} />, label: 'Satisfaction', sub: '100% guaranteed' },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 0.08} className="flex flex-col items-center gap-2">
                <div className="text-primary">{item.icon}</div>
                <div className="font-bold text-gray-900 text-sm">{item.label}</div>
                <div className="text-gray-400 text-xs">{item.sub}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ─────────────────────────────────────── */}
      <section className="py-28 bg-gradient-to-br from-primary-dark via-primary to-primary-mid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <span className="text-5xl mb-6 block">🦖</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
              Ready to Go Prehistoric?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Join over 500 events that made history with DinoRental. Your guests will talk about it for years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WipeButton
                to="/catalog"
                wipeColor="bg-primary-light"
                className="bg-white text-primary px-8 py-3.5 rounded-btn font-bold"
              >
                Browse Dinosaurs
                <ArrowRight size={18} />
              </WipeButton>
              <WipeButton
                onClick={() => setModalOpen(true)}
                wipeColor="bg-amber-600"
                className="bg-accent text-white px-8 py-3.5 rounded-btn font-bold"
              >
                <Phone size={18} />
                Get a Quote
              </WipeButton>
            </div>
          </FadeIn>
        </div>
      </section>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedDino(null);
        }}
        dinosaurId={selectedDino?.id}
        dinosaurName={selectedDino?.name}
      />
    </MotionConfig>
  );
}
