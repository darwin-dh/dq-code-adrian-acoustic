import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/layout';
import HomePage from '@/pages/home';
import ProductsPage from '@/pages/products';
import ProductPage from '@/pages/product';
import AccessoriesPage from '@/pages/accessories';
import AccessoryPage from '@/pages/accessory';
import AboutPage from '@/pages/about';
import ContactPage from '@/pages/contact';
import NotFoundPage from '@/pages/not-found';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="productos" element={<ProductsPage />} />
        <Route path="productos/:slug" element={<ProductPage />} />
        <Route path="accesorios" element={<AccessoriesPage />} />
        <Route path="accesorios/:slug" element={<AccessoryPage />} />
        <Route path="nosotros" element={<AboutPage />} />
        <Route path="contacto" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
