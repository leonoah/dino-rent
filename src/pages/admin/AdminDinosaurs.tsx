import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Eye, Search } from 'lucide-react';
import { toast } from 'sonner';
import { mockDinosaurs } from '../../data/mockData';
import type { Dinosaur } from '../../types';
import { formatPrice, cn } from '../../lib/utils';
import { DangerMeter } from '../../components/DangerMeter';

export function AdminDinosaurs() {
  const [dinos, setDinos] = useState<Dinosaur[]>(mockDinosaurs);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = dinos.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.categoryName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setDinos((prev) => prev.filter((d) => d.id !== id));
    setDeleteId(null);
    toast.success('Dinosaur removed from catalog');
  };

  const toggleAvailability = (id: string) => {
    setDinos((prev) =>
      prev.map((d) => d.id === id ? { ...d, availability: !d.availability } : d)
    );
    toast.success('Availability updated');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Dinosaurs</h1>
          <p className="text-gray-500 text-sm">{dinos.length} dinosaurs in catalog</p>
        </div>
        <button
          onClick={() => toast.info('Add dinosaur form would open here')}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-btn text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add Dinosaur
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dinosaurs..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-btn text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3">Dinosaur</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Danger</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((dino) => (
                <motion.tr
                  key={dino.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={dino.mainImage}
                        alt={dino.name}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{dino.name}</p>
                        <p className="text-xs text-gray-400 truncate max-w-[180px]">{dino.shortDescription}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-600">{dino.categoryName}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-gray-900">{formatPrice(dino.priceFrom)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <DangerMeter level={dino.dangerLevel} />
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => toggleAvailability(dino.id)}
                      className={cn(
                        'text-xs px-2.5 py-1 rounded-full font-medium transition-colors',
                        dino.availability
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-red-100 text-red-600 hover:bg-red-200'
                      )}
                    >
                      {dino.availability ? 'Available' : 'Unavailable'}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <Link
                        to={`/catalog/${dino.slug}`}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye size={15} />
                      </Link>
                      <button
                        onClick={() => toast.info('Edit form would open here')}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setDeleteId(dino.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-4xl text-center mb-3">⚠️</div>
            <h3 className="font-bold text-gray-900 text-center mb-2">Delete Dinosaur?</h3>
            <p className="text-gray-500 text-sm text-center mb-5">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 border border-gray-200 rounded-btn text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-btn text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
