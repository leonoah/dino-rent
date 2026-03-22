import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { cn } from '../lib/utils';

const faqs = [
  {
    id: '1', category: 'Booking',
    q: 'How far in advance should I book a dinosaur?',
    a: 'We recommend booking at least 4–6 weeks in advance, especially for weekends and popular species like the T-Rex. However, we do accommodate last-minute bookings when availability allows.',
  },
  {
    id: '2', category: 'Booking',
    q: 'What is the minimum rental period?',
    a: 'Our minimum rental period is 4 hours. This ensures enough time for setup, the event itself, and breakdown. We offer half-day (4h), full-day (8h), and multi-day packages.',
  },
  {
    id: '3', category: 'Safety',
    q: 'Are the dinosaurs safe for children?',
    a: 'Absolutely! All dinosaurs marked as "Kid Safe" have been specially designed and trained for interaction with children. They come with dedicated handlers who maintain safety at all times. We comply with all local safety regulations.',
  },
  {
    id: '4', category: 'Safety',
    q: 'What safety measures are in place?',
    a: 'Every booking includes certified professional handlers, safety barriers when needed, pre-event safety briefings, liability insurance, and emergency protocols. Our safety record is 100% incident-free.',
  },
  {
    id: '5', category: 'Pricing',
    q: 'What does the price include?',
    a: 'All prices include the dinosaur, professional handler(s), transportation to your venue, setup and breakdown, liability insurance, and a dedicated event coordinator contact. Custom add-ons are quoted separately.',
  },
  {
    id: '6', category: 'Pricing',
    q: 'Do you offer discounts for multiple dinosaurs?',
    a: 'Yes! Booking 2+ dinosaurs gets 10% off. Booking 4+ gets 20% off. We also offer seasonal promotions and loyalty discounts for returning clients. Contact us for a custom package quote.',
  },
  {
    id: '7', category: 'Logistics',
    q: 'What are the space requirements?',
    a: 'Requirements vary by species. Small dinos need at least 5x5m. Standard dinos (T-Rex) need 10x20m. Giants like Diplodocus need 30x15m. We conduct a venue assessment before every booking.',
  },
  {
    id: '8', category: 'Logistics',
    q: 'Do you handle international events?',
    a: 'Currently we serve Israel and neighboring regions. For international requests, please contact us directly — we have handled events in Europe and the Middle East with adequate planning time.',
  },
  {
    id: '9', category: 'Cancellation',
    q: 'What is your cancellation policy?',
    a: 'Cancellations 30+ days before: full refund. 14–30 days: 50% refund. Under 14 days: no refund but credit toward future booking. Weather-related cancellations are handled case-by-case.',
  },
  {
    id: '10', category: 'Events',
    q: 'What types of events are most popular?',
    a: "Corporate launches, birthday parties (especially children's), festivals, school visits, film/TV productions, and weddings are our most common events. We've also done private dinners, brand activations, and museum exhibitions.",
  },
];

const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];

function FAQItem({ faq }: { faq: typeof faqs[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn('border border-gray-200 rounded-card overflow-hidden transition-all', open && 'shadow-card')}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors gap-4"
      >
        <span className={cn('font-semibold text-gray-900 text-sm leading-snug', open && 'text-primary')}>
          {faq.q}
        </span>
        <ChevronDown
          size={18}
          className={cn('flex-shrink-0 text-gray-400 transition-transform', open && 'rotate-180 text-primary')}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = faqs.filter((f) => {
    const matchesCat = activeCategory === 'All' || f.category === activeCategory;
    const matchesSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEOHead title="FAQ" description="Frequently asked questions about dinosaur rentals." />
      <div className="min-h-screen bg-bg-page pt-20">
        <div className="bg-gradient-to-r from-primary-dark to-primary py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-white/70 mb-6">Everything you need to know about renting a dinosaur.</p>
            <div className="relative max-w-md mx-auto">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/90"
              />
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <span className="text-4xl block mb-3">🔍</span>
                No questions match your search.
              </div>
            ) : (
              filtered.map((faq) => <FAQItem key={faq.id} faq={faq} />)
            )}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-gradient-to-r from-primary to-primary-mid rounded-card p-8 text-center text-white">
            <h3 className="font-extrabold text-xl mb-2">Still have questions?</h3>
            <p className="text-white/80 mb-4">Our team is happy to help you plan the perfect prehistoric event.</p>
            <a
              href="mailto:hello@dinorental.com"
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-primary-light px-6 py-2.5 rounded-btn font-bold transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
