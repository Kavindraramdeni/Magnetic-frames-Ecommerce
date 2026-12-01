import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Initialize Google Analytics 4 & WhatsApp Click Conversion Tracking when configured
const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
if (typeof window !== 'undefined' && gaMeasurementId) {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
  document.head.appendChild(script);

  (window as any).dataLayer = (window as any).dataLayer || [];
  const gtag = (...args: any[]) => {
    (window as any).dataLayer.push(args);
  };
  (window as any).gtag = gtag;
  gtag('js', new Date());
  gtag('config', gaMeasurementId);
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
    if (anchor && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'whatsapp_click', {
        event_category: 'conversion',
        event_label: anchor.textContent?.trim() || 'WhatsApp Enquiry',
        link_url: anchor.href
      });
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
