import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockCategories, mockDinosaurs } from '../data/mockData';
import { DinoCard } from '../components/DinoCard';
import { EmptyState } from '../components/EmptyState';
import { InquiryModal } from '../components/InquiryModal';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import type { Dinosaur } from '../types';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);

  const category = mockCategories.find((c) => c.slug === slug);
  const dinos = category
    ? mockDinosaurs.filter((d) => d.categorySlug === slug)
    : [];

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 gap-4">
        <span className="text-6xl">🦕</span>
        <h1 className="text-2xl font-bold">Category Not Found</h1>
        <Link to="/categories" className="text-primary hover:underline">View All Categories</Link>
      </div>
    );
  }

  const handleQuote = (dino: Dinosaur) => {
    setSelectedDino(dino);
    setModalOpen(true);
  };

  return (
    <>
      <SEOHead title={category.name} description={category.description} image={category.image} />
      <div className="min-h-screen bg-bg-page pt-20">
        {/* Banner */}
        <div className="relative h-52 md:h-72 overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-primary-dark/50" />
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <div className="max-w-7xl mx-auto w-full">
              <div className="text-4xl mb-2">{category.icon}</div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-1">
                {category.name}
              </h1>
              <p className="text-white/80 text-base">{category.description}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Breadcrumb
              items={[
                { label: 'Categories', to: '/categories' },
                { label: category.name },
              ]}
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900">
              {dinos.length} dinosaur{dinos.length !== 1 ? 's' : ''} in this category
            </h2>
          </div>

          {dinos.length === 0 ? (
            <EmptyState
              icon={category.icon}
              title="No dinosaurs in this category yet"
              description="Check back soon — we're always expanding our collection!"
              action={{ label: 'Browse All', onClick: () => {} }}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {dinos.map((dino, i) => (
                <motion.div
                  key={dino.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <DinoCard dinosaur={dino} onQuote={handleQuote} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedDino(null); }}
        dinosaurId={selectedDino?.id}
        dinosaurName={selectedDino?.name}
      />
    </>
  );
}
