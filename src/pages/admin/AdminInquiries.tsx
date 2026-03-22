import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Users, Phone, Mail, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { mockInquiries, mockDinosaurs } from '../../data/mockData';
import type { RentalInquiry } from '../../types';
import { cn } from '../../lib/utils';

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  in_review: 'bg-yellow-100 text-yellow-700',
  quoted: 'bg-purple-100 text-purple-700',
  confirmed: 'bg-green-100 text-green-700',
  closed: 'bg-gray-100 text-gray-600',
};

const allStatuses = ['new', 'in_review', 'quoted', 'confirmed', 'closed'];

export function AdminInquiries() {
  const [inquiries, setInquiries] = useState<RentalInquiry[]>(mockInquiries);
  const [selected, setSelected] = useState<RentalInquiry | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered = filterStatus === 'all'
    ? inquiries
    : inquiries.filter((i) => i.status === filterStatus);

  const updateStatus = (id: string, status: RentalInquiry['status']) => {
    setInquiries((prev) =>
      prev.map((i) => i.id === id ? { ...i, status } : i)
    );
    if (selected?.id === id) {
      setSelected((prev) => prev ? { ...prev, status } : null);
    }
    toast.success('Status updated');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Inquiries</h1>
        <p className="text-gray-500 text-sm">{inquiries.length} total inquiries</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterStatus('all')}
          className={cn(
            'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
            filterStatus === 'all' ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
          )}
        >
          All ({inquiries.length})
        </button>
        {allStatuses.map((status) => {
          const count = inquiries.filter((i) => i.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors',
                filterStatus === status ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              )}
            >
              {status.replace('_', ' ')} ({count})
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="bg-white rounded-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Dinosaur</th>
                <th className="px-5 py-3">Event Date</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((inquiry) => {
                const dino = mockDinosaurs.find((d) => d.id === inquiry.dinosaurId);
                return (
                  <motion.tr
                    key={inquiry.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelected(inquiry)}
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-sm text-gray-900">{inquiry.fullName}</p>
                      <p className="text-xs text-gray-400">{inquiry.email}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {dino?.name || '—'}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {inquiry.eventDate}
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs capitalize text-gray-600">{inquiry.eventType}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium capitalize', statusColors[inquiry.status])}>
                        {inquiry.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelected(inquiry); }}
                        className="text-xs text-primary hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Inquiry Details</h2>
                <button onClick={() => setSelected(null)} className="p-1.5 text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-5">
                {/* Status changer */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Status</p>
                  <div className="flex flex-wrap gap-2">
                    {allStatuses.map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(selected.id, s as RentalInquiry['status'])}
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors',
                          selected.status === s
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        )}
                      >
                        {s.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Client Info */}
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <p className="font-bold text-gray-900">{selected.fullName}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail size={14} />
                    <a href={`mailto:${selected.email}`} className="hover:text-primary">{selected.email}</a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone size={14} />
                    <a href={`tel:${selected.phone}`} className="hover:text-primary">{selected.phone}</a>
                  </div>
                </div>

                {/* Event Details */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-gray-400 uppercase">Event Details</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-gray-100 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
                        <Calendar size={12} />
                        Date
                      </div>
                      <p className="text-sm font-semibold">{selected.eventDate}</p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
                        <Users size={12} />
                        Participants
                      </div>
                      <p className="text-sm font-semibold">{selected.participantsCount || '—'}</p>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
                      <MapPin size={12} />
                      Location
                    </div>
                    <p className="text-sm font-semibold">{selected.eventLocation}</p>
                  </div>
                </div>

                {/* Dinosaur */}
                {selected.dinosaurId && (() => {
                  const dino = mockDinosaurs.find((d) => d.id === selected.dinosaurId);
                  return dino ? (
                    <div className="flex items-center gap-3 bg-primary-light rounded-xl p-3">
                      <img src={dino.mainImage} alt={dino.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="text-xs text-gray-500">Requested Dinosaur</p>
                        <p className="font-bold text-gray-900 text-sm">{dino.name}</p>
                      </div>
                    </div>
                  ) : null;
                })()}

                {/* Notes */}
                {selected.notes && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
                      <MessageSquare size={12} />
                      Notes
                    </div>
                    <p className="text-sm text-gray-700 bg-gray-50 rounded-xl p-3">{selected.notes}</p>
                  </div>
                )}

                {/* Quick Reply */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Quick Reply</p>
                  <a
                    href={`mailto:${selected.email}?subject=Re: Dinosaur Rental Inquiry`}
                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-2.5 rounded-btn text-sm font-semibold transition-colors"
                  >
                    <Mail size={16} />
                    Reply via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
