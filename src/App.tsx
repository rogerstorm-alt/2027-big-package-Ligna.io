import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CoreSystems } from './components/CoreSystems';
import { LaunchAndMonthly } from './components/LaunchAndMonthly';
import { InteractivePreview } from './components/InteractivePreview';
import { ConversionHub } from './components/ConversionHub';
import { Footer } from './components/Footer';
import { AiChatWidget } from './components/AiChatWidget';

export default function App() {
  const [crmRefreshSignal, setCrmRefreshSignal] = useState(0);

  const scrollToStart = () => {
    const el = document.getElementById('get-started');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const bumpCrm = () => {
    setCrmRefreshSignal((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0D10] text-[#F3F4F6]">
      <Header onStartClick={scrollToStart} />
      <main className="flex-1">
        <Hero onStartClick={scrollToStart} />
        <CoreSystems />
        <LaunchAndMonthly onStartClick={scrollToStart} />
        <InteractivePreview />
        <ConversionHub refreshSignal={crmRefreshSignal} onRecordCreated={bumpCrm} />
      </main>
      <Footer />
      <AiChatWidget onLeadCaptured={bumpCrm} />
    </div>
  );
}
