import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import { SEOHead } from '../components/SEOHead';

export function ContactPage() {
  return (
    <>
      <SEOHead title="Contact & Get a Quote" description="Get in touch with DinoRental for your next event." />
      <div className="min-h-screen bg-bg-page pt-20">
        <div className="bg-gradient-to-r from-primary-dark to-primary py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold text-white mb-3"
            >
              Get a Quote
            </motion.h1>
            <p className="text-white/70 text-lg">Tell us about your event. We'll respond within 24 hours.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-card shadow-card p-6"
              >
                <h2 className="font-bold text-gray-900 text-lg mb-5">Contact Information</h2>
                <div className="space-y-4">
                  {[
                    { icon: <Phone size={18} />, label: 'Phone', value: '+1 (800) DINO-RENT' },
                    { icon: <Mail size={18} />, label: 'Email', value: 'hello@dinorental.com' },
                    { icon: <MapPin size={18} />, label: 'Service Area', value: 'Israel & surrounding regions' },
                    { icon: <Clock size={18} />, label: 'Hours', value: 'Mon–Fri 9:00–18:00' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-9 h-9 bg-primary-light rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                        <p className="text-sm font-semibold text-gray-800">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-primary to-primary-mid rounded-card p-6 text-white"
              >
                <div className="text-4xl mb-3">🦖</div>
                <h3 className="font-bold text-lg mb-2">Need Help Choosing?</h3>
                <p className="text-white/80 text-sm mb-4">
                  Our dinosaur experts are here to help you pick the perfect prehistoric companion for your event.
                </p>
                <a
                  href="tel:+18003466736"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-btn text-sm font-semibold transition-colors"
                >
                  <Phone size={16} />
                  Call Now
                </a>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-2 bg-white rounded-card shadow-card p-6 md:p-8"
            >
              <h2 className="font-bold text-gray-900 text-xl mb-6">Send an Inquiry</h2>
              <InquiryForm />
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
