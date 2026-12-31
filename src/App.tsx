import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PageHeader } from './components/PageHeader';
import { CoreSystems } from './components/CoreSystems';
import { LaunchSection, MonthlySection } from './components/LaunchAndMonthly';
import { PlansPage } from './components/PlansPage';
import { InteractivePreview } from './components/InteractivePreview';
import { ConversionHub } from './components/ConversionHub';
import { Footer } from './components/Footer';
import { AiChatWidget } from './components/AiChatWidget';
import { normalizeRoute, usePageSeo, type RoutePath } from './lib/seo';

function readLocation(): { path: RoutePath; search: string } {
  return {
    path: normalizeRoute(window.location.pathname),
    search: window.location.search,
  };
}

export default function App() {
  const [locationState, setLocationState] = useState(() => readLocation());
  const [crmRefreshSignal, setCrmRefreshSignal] = useState(0);

  const currentPath = locationState.path;
  usePageSeo(currentPath);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(readLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: RoutePath, search = '') => {
    const nextUrl = `${path}${search}`;
    if (window.location.pathname !== path || window.location.search !== search) {
      window.history.pushState({}, '', nextUrl);
    }
    setLocationState({ path, search });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bumpCrm = () => {
    setCrmRefreshSignal((prev) => prev + 1);
  };

  const params = new URLSearchParams(locationState.search);
  const initialHubTab: 'quote' | 'book' = params.get('tab') === 'book' ? 'book' : 'quote';
  const selectedPlan = params.get('plan') || '';

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0D10] text-[#F3F4F6]">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}

        {currentPath === '/included' && (
          <>
            <PageHeader
              currentLabel="Included"
              title="Every one of these, in every build."
              subtitle="No add-on tiers or locked modules. All 14 core systems below are installed and connected together from day one."
              onNavigate={navigate}
            />
            <CoreSystems />
          </>
        )}

        {currentPath === '/launch' && (
          <>
            <PageHeader
              currentLabel="48-Hour Launch"
              title="Live in 48 hours. Ready for your review."
              subtitle="Your $497 one-time setup delivers the custom website, 34 launch blog posts, 30 days of social posts, Engagement Pixel, and your own App Studio app."
              onNavigate={navigate}
            />
            <LaunchSection onStartClick={() => navigate('/start')} />
          </>
        )}

        {currentPath === '/monthly' && (
          <>
            <PageHeader
              currentLabel="Monthly"
              title="Every month, we run the marketing and updates for you."
              subtitle="Google and Facebook ads managed, fresh blog/social/Google content, backlink outreach, AI-answer fixes, reporting, and unlimited edits."
              onNavigate={navigate}
            />
            <MonthlySection onStartClick={() => navigate('/plans')} />
          </>
        )}

        {currentPath === '/plans' && (
          <>
            <PageHeader
              currentLabel="Plans"
              title="Pick the level that fits your shop"
              subtitle="Every plan begins with the same $497 one-time setup so your foundation is live in 48 hours."
              onNavigate={navigate}
            />
            <PlansPage onNavigate={navigate} />
          </>
        )}

        {currentPath === '/demo' && (
          <>
            <PageHeader
              currentLabel="Live Demo"
              title="See how the finished system actually works."
              subtitle="Try the missed-call text-back sequence, approve sample social posts, switch Google review reply tones, and inspect our plain-English report format."
              onNavigate={navigate}
            />
            <InteractivePreview />
          </>
        )}

        {currentPath === '/start' && (
          <>
            <PageHeader
              currentLabel="Start"
              title="Request your 48-hour build or book a walkthrough."
              subtitle="$497 one-time setup · Live in 48 hours."
              onNavigate={navigate}
            />
            <ConversionHub
              refreshSignal={crmRefreshSignal}
              onRecordCreated={bumpCrm}
              initialTab={initialHubTab}
              selectedPlan={selectedPlan}
            />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
      <AiChatWidget onLeadCaptured={bumpCrm} />
    </div>
  );
}
