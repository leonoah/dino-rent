import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Inbox, TrendingUp, DollarSign, Plus, ArrowRight } from 'lucide-react';
import { mockDinosaurs, mockInquiries } from '../../data/mockData';
import { formatPrice } from '../../lib/utils';
import { cn } from '../../lib/utils';

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  in_review: 'bg-yellow-100 text-yellow-700',
  quoted: 'bg-purple-100 text-purple-700',
  confirmed: 'bg-green-100 text-green-700',
  closed: 'bg-gray-100 text-gray-600',
};

export function AdminDashboard() {
  const totalRevenue = mockInquiries
    .filter((i) => i.status === 'confirmed')
    .reduce((acc, i) => {
      const dino = mockDinosaurs.find((d) => d.id === i.dinosaurId);
      return acc + (dino?.priceFrom || 0);
    }, 0);

  const stats = [
    { label: 'Total Inquiries', value: mockInquiries.length, icon: <Inbox size={22} />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Dinosaurs', value: mockDinosaurs.filter((d) => d.availability).length, icon: <span className="text-xl leading-none">🦖</span>, color: 'bg-green-50 text-green-600' },
    { label: 'Confirmed Events', value: mockInquiries.filter((i) => i.status === 'confirmed').length, icon: <TrendingUp size={22} />, color: 'bg-purple-50 text-purple-600' },
    { label: 'Revenue', value: formatPrice(totalRevenue), icon: <DollarSign size={22} />, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back, Admin</p>
        </div>
        <Link
          to="/admin/dinosaurs/new"
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-btn text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add Dinosaur
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-card shadow-card p-5"
          >
            <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center mb-3', stat.color)}>
              {stat.icon}
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-card shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Recent Inquiries</h2>
            <Link to="/admin/inquiries" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {mockInquiries.slice(0, 4).map((inquiry) => {
              const dino = mockDinosaurs.find((d) => d.id === inquiry.dinosaurId);
              return (
                <div key={inquiry.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                    {inquiry.fullName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">{inquiry.fullName}</p>
                    <p className="text-xs text-gray-400 truncate">{dino?.name || 'Unknown dinosaur'}</p>
                  </div>
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium capitalize', statusColors[inquiry.status])}>
                    {inquiry.status.replace('_', ' ')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-card shadow-card p-6">
          <h2 className="font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { to: '/admin/dinosaurs', icon: '🦖', label: 'Manage Dinosaurs' },
              { to: '/admin/inquiries', icon: '📬', label: 'View Inquiries' },
              { to: '/catalog', icon: '👁️', label: 'View Catalog' },
              { to: '/contact', icon: '📞', label: 'Contact Form' },
            ].map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="flex flex-col items-center gap-2 p-4 bg-bg-page rounded-xl hover:bg-primary-light transition-colors group"
              >
                <span className="text-2xl">{action.icon}</span>
                <span className="text-xs font-medium text-gray-600 group-hover:text-primary text-center">
                  {action.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Dino Status */}
      <div className="bg-white rounded-card shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Dinosaur Status</h2>
          <Link to="/admin/dinosaurs" className="text-xs text-primary hover:underline flex items-center gap-1">
            Manage <ArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-400 uppercase tracking-wide">
                <th className="pb-3">Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockDinosaurs.slice(0, 6).map((dino) => (
                <tr key={dino.id} className="hover:bg-gray-50">
                  <td className="py-3 text-sm font-medium text-gray-900">{dino.name}</td>
                  <td className="py-3 text-sm text-gray-500">{dino.categoryName}</td>
                  <td className="py-3 text-sm text-gray-900">{formatPrice(dino.priceFrom)}</td>
                  <td className="py-3">
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full font-medium',
                      dino.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                    )}>
                      {dino.availability ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
