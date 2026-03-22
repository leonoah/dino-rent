import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { InquiryForm } from './InquiryForm';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  dinosaurId?: string;
  dinosaurName?: string;
}

export function InquiryModal({ isOpen, onClose, dinosaurId, dinosaurName }: InquiryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-4 top-[5%] bottom-[5%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 bg-white rounded-card shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Get a Quote</h2>
                {dinosaurName && (
                  <p className="text-sm text-gray-500 mt-0.5">For: {dinosaurName}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <InquiryForm
                prefillDinosaurId={dinosaurId}
                onSuccess={onClose}
                compact
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
