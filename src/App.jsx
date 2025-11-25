import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Payment from './Page/Payment';
import Product from './Page/Product';
import Header from './Component/Header';
import Plan from './Page/Plan';
import ToyPlan from './Page/ToyPlan';
import ProductDescription from "./Page/ProductDescription";
import Footer from './Component/Footer';

const App = () => {
  const location = useLocation();
  const shouldHideHeader = location.pathname.startsWith('/product/');
  const footerHiddenPaths = ['/toyplan', '/products', '/product/'];
  const shouldHideFooter = footerHiddenPaths.some(path => location.pathname.startsWith(path));

  return (
    <div>
      {!shouldHideHeader && <Header />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Navigate to="/plans" replace />} />
          <Route path="/plans" element={<Plan />} />
          <Route path="/toyplan" element={<ToyPlan />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/products" element={<Product />} />
          <Route path="/product/:slug" element={<ProductDescription />} />
        </Routes>
      </main>

      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default App;
