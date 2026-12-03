import { useEffect } from 'react';

export function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Rugmani RP`
      : 'Rugmani RP | B.Tech Information Technology Student';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
