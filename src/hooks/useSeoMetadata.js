import { useEffect } from 'react';
import { CREATOR } from '../data/portfolioData';

export function useSeoMetadata() {
  useEffect(() => {
    document.title = `${CREATOR.displayName} — ${CREATOR.title}`;

    const setMeta = (selector, content) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const description = `${CREATOR.tagline} Personal portfolio of ${CREATOR.displayName}, an ${CREATOR.title} based in ${CREATOR.location}.`;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', `${CREATOR.displayName} — ${CREATOR.title}`);
    setMeta('meta[property="og:description"]', description);
  }, []);
}
