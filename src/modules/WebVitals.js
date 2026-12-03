import { onCLS, onLCP, onINP } from 'web-vitals/attribution';

const isLive = window.location.hostname === 'bitcoinchaser.com';

function send(metric, details) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'web_vitals',
    metric_name: metric.name,
    metric_value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    metric_rating: metric.rating,
    metric_id: metric.id,
    page_path: window.location.pathname,
    device: window.innerWidth < 768 ? 'mobile' : 'desktop',
    ...details,
  });
}

if (isLive) {
  onCLS((m) => send(m, {
    element: (m.attribution.largestShiftTarget || '').slice(0, 100),
    load_state: m.attribution.loadState,
  }));

  onLCP((m) => send(m, {
    element: (m.attribution.target || '').slice(0, 100),
    ttfb: Math.round(m.attribution.timeToFirstByte),
    render_delay: Math.round(m.attribution.elementRenderDelay),
  }));

  onINP((m) => send(m, {
    element: (m.attribution.interactionTarget || '').slice(0, 100),
    load_state: m.attribution.loadState,
  }));
}