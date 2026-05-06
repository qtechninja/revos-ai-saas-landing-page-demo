import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { ToastProvider } from './components/ui/Toast';
import { WaitlistProvider } from './components/WaitlistModal';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';

export default function App() {
  return (
    <ToastProvider>
      <WaitlistProvider>
        <Layout>
          <Routes>
            <Route path="/"         element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing"  element={<PricingPage />} />
          </Routes>
        </Layout>
      </WaitlistProvider>
    </ToastProvider>
  );
}
