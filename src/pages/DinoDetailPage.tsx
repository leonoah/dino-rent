import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Ruler, ArrowUpDown, Shield, Tag, Phone } from 'lucide-react';
import { mockDinosaurs } from '../data/mockData';
import { formatPrice } from '../lib/utils';
import { ImageGallery } from '../components/ImageGallery';
import { CategoryBadge } from '../components/CategoryBadge';
import { DangerMeter } from '../components/DangerMeter';
import { InquiryModal } from '../components/InquiryModal';
import { DinoCard } from '../components/DinoCard';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';

export function DinoDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [modalOpen, setModalOpen] = useState(false);

  const dino = mockDinosaurs.find((d) => d.slug === slug);

  if (!dino) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 gap-4">
        <span className="text-6xl">🦕</span>
        <h1 className="text-2xl font-bold text-gray-900">Dinosaur Not Found</h1>
        <Link to="/catalog" className="text-primary hover:underline">Back to Catalog</Link>
      </div>
    );
  }

  const similar = mockDinosaurs
    .filter((d) => d.categoryId === dino.categoryId && d.id !== dino.id)
    .slice(0, 3);

  return (
    <>
      <SEOHead
        title={dino.name}
        description={dino.shortDescription}
        image={dino.mainImage}
      />
      <div className="min-h-screen bg-bg-page pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Breadcrumb
              items={[
                { label: 'Catalog', to: '/catalog' },
                { label: dino.categoryName, to: `/categories/${dino.categorySlug}` },
                { label: dino.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ImageGallery images={dino.gallery} alt={dino.name} />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <CategoryBadge name={dino.categoryName} />
                {dino.isKidFriendly && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    Kid Safe
                  </span>
                )}
                {!dino.availability && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">
                    Unavailable
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
                {dino.name}
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <DangerMeter level={dino.dangerLevel} showLabel size="md" />
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">{dino.fullDescription}</p>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                    <ArrowUpDown size={12} />
                    Height
                  </div>
                  <span className="font-bold text-gray-900">
                    {(dino.sizeHeightCm / 100).toFixed(1)}m
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                    <Ruler size={12} />
                    Length
                  </div>
                  <span className="font-bold text-gray-900">
                    {(dino.sizeLengthCm / 100).toFixed(1)}m
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm col-span-2">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                    <MapPin size={12} />
                    Available Locations
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dino.locationAvailability.map((loc) => (
                      <span key={loc} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 flex-wrap mb-6">
                <Tag size={14} className="text-gray-400" />
                {dino.tags.map((tag) => (
                  <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Sticky CTA */}
              <div className="mt-auto bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-gray-400 text-sm">Starting from</span>
                  <span className="text-4xl font-extrabold text-primary">
                    {formatPrice(dino.priceFrom)}
                  </span>
                </div>
                <button
                  onClick={() => setModalOpen(true)}
                  disabled={!dino.availability}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-3.5 px-6 rounded-btn font-bold text-base transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mb-3"
                >
                  <Phone size={20} />
                  Request a Quote
                </button>
                <div className="flex items-center gap-2 text-xs text-gray-400 justify-center">
                  <Shield size={12} />
                  Professional handler included · Safety guaranteed
                </div>
              </div>
            </motion.div>
          </div>

          {/* Similar Dinosaurs */}
          {similar.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                Similar Dinosaurs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similar.map((d) => (
                  <DinoCard key={d.id} dinosaur={d} onQuote={() => { setModalOpen(true); }} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        dinosaurId={dino.id}
        dinosaurName={dino.name}
      />
    </>
  );
}
