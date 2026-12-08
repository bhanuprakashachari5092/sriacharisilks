import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import StoreDrawers from './components/StoreDrawers';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';

const CollectionsPage = lazy(() => import('./pages/CollectionsPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

const RouteLoader = () => (
  <div className="min-h-[60vh] bg-charcoal flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <StoreProvider>
      <div className="font-body bg-cream text-dark min-h-screen flex flex-col">
        <Navbar />
        <StoreDrawers />
        <main className="flex-1">
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:category" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}

export default App;
