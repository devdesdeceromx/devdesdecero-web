// Redes oficiales. Si cambian, también se pueden sobrescribir desde /admin (Ajustes del sitio).
// PENDIENTE confirmar: usuario de TikTok e Instagram (se asumió @devdesdeceromx).
export const socials = [
  { key: 'YouTube', handle: '@DevDesdeCeroMx', url: 'https://www.youtube.com/@DevDesdeCeroMx' },
  { key: 'TikTok', handle: '@devdesdeceromx', url: 'https://www.tiktok.com/@devdesdeceromx' },
  { key: 'Instagram', handle: '@devdesdeceromx', url: 'https://www.instagram.com/devdesdeceromx' },
  { key: 'Facebook', handle: '@devdesdeceromx', url: 'https://www.facebook.com/devdesdeceromx' },
] as const;

// PENDIENTE: enlaces a la lista de reproducción de cada serie. Mientras tanto apuntan al canal.
const channel = 'https://www.youtube.com/@DevDesdeCeroMx/videos';
export const seriesLinks = [channel, channel, channel];

// Íconos (trazos simples de 24x24, color con currentColor).
export const socialIcons: Record<string, string> = {
  YouTube: '<path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/>',
  TikTok: '<path fill="currentColor" d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a7.9 7.9 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7Z"/>',
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>',
  Facebook: '<path fill="currentColor" d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z"/>',
};
