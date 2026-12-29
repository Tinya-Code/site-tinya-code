import { action } from '@tinya-code/gas-admin';

function safeRows(repo) {
  if (!repo || typeof repo.list !== 'function') return [];
  const res = repo.list({ page: 1, size: 200 });
  return Array.isArray(res?.rows) ? res.rows : [];
}

function byPosition(a, b) {
  return (Number(a?.position) || 0) - (Number(b?.position) || 0);
}

export const publicContentAction = action('public-content', {
  access: { read: ['public', 'staff', 'admin', 'superadmin', 'root'] },
  run({ db }) {
    const settingsRows = safeRows(db.site_settings);
    const settings = settingsRows.find((r) => r.id === 'main') || settingsRows[0] || null;
    const services = safeRows(db.services).filter((s) => s.active !== false).sort(byPosition);
    const testimonials = safeRows(db.testimonials).filter((t) => t.active !== false).sort(byPosition);
    const brands = safeRows(db.brands).filter((b) => b.active !== false).sort(byPosition);
    const faqs = safeRows(db.faqs).filter((f) => f.active !== false).sort(byPosition);

    return {
      settings,
      services,
      testimonials,
      brands,
      faqs,
    };
  },
});
