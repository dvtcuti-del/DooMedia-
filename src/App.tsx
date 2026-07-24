import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { AuthModal } from './components/AuthModal';

import { Hero } from './components/Hero';
import { DashboardView } from './components/DashboardView';
import { PublicVerificationView } from './components/PublicVerificationView';
import { WatermarkStudio } from './components/WatermarkStudio';
import { DMCAToolView } from './components/DMCAToolView';
import { AdminConsoleView } from './components/AdminConsoleView';
import { PricingView } from './components/PricingView';
import { KnowledgeBaseView } from './components/KnowledgeBaseView';
import { GalleryView } from './components/GalleryView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Background ambient lighting glow circles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-blue-600/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[70%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 blur-3xl pointer-events-none -z-10" />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeTab === 'home' && <Hero />}
          {activeTab === 'gallery' && <GalleryView />}
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'verification' && <PublicVerificationView />}
          {activeTab === 'watermark' && <WatermarkStudio />}
          {activeTab === 'dmca' && <DMCAToolView />}
          {activeTab === 'admin' && <AdminConsoleView />}
          {activeTab === 'pricing' && <PricingView />}
          {activeTab === 'knowledge' && <KnowledgeBaseView />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
        <Header />
        <div className="flex-grow">
          <MainContent />
        </div>
        <Footer />
        <Toast />
        <AuthModal />
      </div>
    </AppProvider>
  );
}

export default App;
