import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Award, Leaf, Heart, Users, Zap } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

const stats = [
  { value: '2018', label: 'Founded' },
  { value: '500+', label: 'Events' },
  { value: '12', label: 'Species' },
  { value: '50+', label: 'Team Members' },
];

const team = [
  {
    name: 'Dr. Rex Hartley',
    role: 'Chief Paleontologist',
    bio: 'Former museum curator turned entrepreneur. 20 years studying dinosaur behavior.',
    emoji: '🦖',
  },
  {
    name: 'Sarah Stones',
    role: 'Head of Safety',
    bio: 'Certified zoologist ensuring every interaction is safe and controlled.',
    emoji: '🛡️',
  },
  {
    name: 'Marcus Jurassic',
    role: 'Head of Operations',
    bio: 'Event logistics expert managing 50+ simultaneous deployments.',
    emoji: '⚙️',
  },
  {
    name: 'Lena Fossil',
    role: 'Creative Director',
    bio: 'Designing immersive prehistoric experiences for 8 years.',
    emoji: '🎨',
  },
];

const values = [
  { icon: <Shield size={24} />, title: 'Safety First', desc: 'Every creature comes with certified handlers and full safety protocols.' },
  { icon: <Award size={24} />, title: 'Excellence', desc: 'We maintain the highest standards in animatronics and performance.' },
  { icon: <Leaf size={24} />, title: 'Sustainability', desc: 'Eco-friendly operations and responsible event management.' },
  { icon: <Heart size={24} />, title: 'Passion', desc: "We genuinely love dinosaurs. It shows in everything we do." },
  { icon: <Users size={24} />, title: 'Community', desc: 'Part of the proceeds support natural history education programs.' },
  { icon: <Zap size={24} />, title: 'Innovation', desc: 'Constantly pushing the boundaries of what prehistoric entertainment can be.' },
];

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-5xl font-extrabold text-white mb-1">{value}</div>
      <div className="text-white/70 text-sm">{label}</div>
    </motion.div>
  );
}

export function AboutPage() {
  return (
    <>
      <SEOHead title="About DinoRental" description="Learn the story behind the world's premier dinosaur rental service." />
      <div className="min-h-screen bg-bg-page pt-20">
        {/* Hero */}
        <div className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-mid">
          <div className="absolute inset-0 opacity-10">
            {['🦖', '🦕', '🦴', '🌿'].map((emoji, i) => (
              <span
                key={i}
                className="absolute text-8xl"
                style={{ top: `${20 + i * 20}%`, left: `${10 + i * 22}%`, transform: 'rotate(-15deg)' }}
              >
                {emoji}
              </span>
            ))}
          </div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-extrabold text-white mb-5"
            >
              Our Story
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/80 text-lg leading-relaxed"
            >
              DinoRental was born from a simple idea: what if you could bring the wonder of the prehistoric world to life at any event? Since 2018, we've been making that dream a reality for hundreds of clients worldwide.
            </motion.p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-primary py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </div>

        {/* Story */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
                  alt="Our first T-Rex"
                  className="rounded-card shadow-card w-full object-cover aspect-[4/3]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">How It All Started</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  In 2018, Dr. Rex Hartley and his team of paleontology enthusiasts had a crazy idea after seeing children's faces light up at a museum exhibit. What if we could bring that same wonder directly to events?
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Starting with a single T-Rex and a pickup truck, DinoRental grew from a local curiosity to the region's premier prehistoric entertainment company, now boasting 12 species and hundreds of events per year.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Every dinosaur in our collection is crafted with obsessive attention to detail, making them as scientifically accurate as they are breathtaking.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-bg-page">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Our Values</h2>
              <p className="text-gray-500">What drives us every day</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-card shadow-card p-6"
                >
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center text-primary mb-4">
                    {val.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{val.title}</h3>
                  <p className="text-gray-500 text-sm">{val.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Meet the Team</h2>
              <p className="text-gray-500">The passionate people behind DinoRental</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-bg-page rounded-card p-6 text-center"
                >
                  <div className="text-5xl mb-4">{member.emoji}</div>
                  <h3 className="font-bold text-gray-900 mb-0.5">{member.name}</h3>
                  <p className="text-primary text-xs font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
