import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { DinoDetailPage } from './pages/DinoDetailPage';
import { CategoriesListPage } from './pages/CategoriesListPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminDinosaurs } from './pages/admin/AdminDinosaurs';
import { AdminInquiries } from './pages/admin/AdminInquiries';

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20 gap-4 text-center px-4">
      <span className="text-7xl">🦕</span>
      <h1 className="text-4xl font-extrabold text-gray-900">404 — Page Not Found</h1>
      <p className="text-gray-500 max-w-md">
        Looks like this page went extinct. Let's get you back to the Jurassic era.
      </p>
      <a href="/" className="mt-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-btn font-bold transition-colors">
        Back to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="dinosaurs" element={<AdminDinosaurs />} />
        <Route path="inquiries" element={<AdminInquiries />} />
      </Route>

      {/* Main */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:slug" element={<DinoDetailPage />} />
        <Route path="/categories" element={<CategoriesListPage />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
