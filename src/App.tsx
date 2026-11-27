import React from 'react';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CartProvider } from './context/CartContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

const PageOutlet: React.FC = () => {
  const { pathname, navigate } = useRouter();

  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return <HomePage />;
  }
  if (cleanPath === '/about') {
    return <AboutPage />;
  }
  if (cleanPath === '/products') {
    return <ProductsPage />;
  }
  if (cleanPath.startsWith('/products/')) {
    const slug = cleanPath.replace('/products/', '');
    return <ProductDetailPage slug={slug} />;
  }
  if (cleanPath === '/gallery') {
    return <GalleryPage />;
  }
  if (cleanPath === '/contact') {
    return <ContactPage />;
  }
  if (cleanPath === '/checkout') {
    return <CheckoutPage />;
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173D2B] mb-3">
        404 · Page Not Found
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#4B1028] mb-4">
        This Page Could Not Be Found
      </h1>
      <p className="text-base text-[#5A4E52] max-w-md mx-auto mb-8">
        The link you followed may have moved. Return to the GC ZOBO homepage or explore our hibiscus beverages.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
        >
          Back to Home
        </button>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors cursor-pointer"
        >
          Explore Our Products
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[#F8F4EB] text-[#1E171A]">
          <Header />
          <main className="flex-1">
            <PageOutlet />
          </main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
        </div>
      </CartProvider>
    </RouterProvider>
  );
}
