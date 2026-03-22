import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Ruler, AlertTriangle } from 'lucide-react';
import type { Dinosaur } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { CategoryBadge } from './CategoryBadge';
import { DangerMeter } from './DangerMeter';

interface DinoCardProps {
  dinosaur: Dinosaur;
  onQuote?: (dino: Dinosaur) => void;
}

export function DinoCard({ dinosaur, onQuote }: DinoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden group flex flex-col',
        !dinosaur.availability && 'opacity-80'
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={dinosaur.mainImage}
          alt={dinosaur.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!dinosaur.availability && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white/90 text-gray-800 px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5">
              <AlertTriangle size={14} className="text-amber-500" />
              Currently Unavailable
            </span>
          </div>
        )}
        {dinosaur.isFeatured && (
          <div className="absolute top-3 left-3">
            <span className="bg-accent text-white px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
              Featured
            </span>
          </div>
        )}
        {dinosaur.isKidFriendly && (
          <div className="absolute top-3 right-3">
            <span className="bg-green-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
              Kid Safe
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <CategoryBadge name={dinosaur.categoryName} />
          <DangerMeter level={dinosaur.dangerLevel} />
        </div>

        <h3 className="font-bold text-gray-900 text-lg mb-1.5 leading-tight">
          {dinosaur.name}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
          {dinosaur.shortDescription}
        </p>

        {/* Specs */}
        <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Ruler size={12} />
            {(dinosaur.sizeLengthCm / 100).toFixed(1)}m long
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {dinosaur.locationAvailability[0]}
            {dinosaur.locationAvailability.length > 1 && ` +${dinosaur.locationAvailability.length - 1}`}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-xs text-gray-400">From</span>
            <div className="text-2xl font-extrabold text-primary leading-none">
              {formatPrice(dinosaur.priceFrom)}
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/catalog/${dinosaur.slug}`}
              className="px-3 py-2 border border-gray-200 hover:border-primary text-gray-700 hover:text-primary rounded-btn text-sm font-medium transition-colors"
            >
              Details
            </Link>
            <button
              onClick={() => onQuote?.(dinosaur)}
              disabled={!dinosaur.availability}
              className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-btn text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
