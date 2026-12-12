import site from '../data/site.json';

const { config } = site;

// WhatsApp-link: het nummer staat op één plek, in src/data/site.json > config.whatsapp
export const whatsappUrl = () =>
  `https://wa.me/${config.whatsapp}` +
  (config.whatsappText ? `?text=${encodeURIComponent(config.whatsappText)}` : '');

export const phoneUrl = () => `tel:${config.phone.replace(/[^\d+]/g, '') || config.phone}`;
export const mailUrl = () => `mailto:${config.email}`;
