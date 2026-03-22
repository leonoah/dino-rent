import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { mockCategories } from '../data/mockData';
import { SEOHead } from '../components/SEOHead';

export function CategoriesListPage() {
  return (
    <>
      <SEOHead title="Dinosaur Categories" description="Explore all dinosaur categories — from carnivores to kid-friendly species." />
      <div className="min-h-screen bg-bg-page pt-20">
        <div className="bg-gradient-to-r from-primary-dark to-primary py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
              All Categories
            </h1>
            <p className="text-white/70 text-lg">
              Choose your dinosaur type and find the perfect match for your event.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group block bg-white rounded-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-4 text-3xl">{cat.icon}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                        {cat.name}
                      </h2>
                      <ChevronRight
                        size={18}
                        className="text-gray-300 group-hover:text-primary transition-colors"
                      />
                    </div>
                    <p className="text-gray-500 text-sm mb-3">{cat.description}</p>
                    <span className="text-xs font-semibold text-primary bg-primary-light px-2.5 py-1 rounded-full">
                      {cat.count} dinosaurs
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
