import { defineSeed } from '@tinya-code/gas-admin';

export const siteSettingsSeed = defineSeed('site_settings', {
  keyField: 'id',
  rows: [
    {
      id: 'main',
      brandName: 'TinyaCode',
      tagline: 'Tecnología con identidad peruana',
      topbarMessage: 'Desarrollo web y soluciones digitales para negocios de todo el Perú',
      heroEyebrow: 'Tecnología con identidad peruana',
      heroTitle: 'Diseño web y soluciones digitales',
      heroHighlight: 'para tu negocio.',
      heroDescription:
        'Desarrollamos páginas web, tiendas online, sistemas de venta y soluciones NFC para negocios de Lima y todo el Perú. Diseño, tecnología y acompañamiento en un mismo equipo.',
      whatsappNumber: '51924932128',
      whatsappDefaultMessage: 'Hola Tinyacode, quiero información sobre sus soluciones digitales.',
      contactEmail: 'tinyacode@gmail.com',
      locationText: 'Lima, Perú · Atención a nivel nacional',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61587205949937',
      tiktokUrl: 'https://www.tiktok.com/@tinyacode',
      youtubeUrl: 'https://www.youtube.com/@TinyaCode',
      instagramUrl: 'https://www.instagram.com/tinyacode/',
      campaignTitle: 'Tu negocio tiene algo que contar. Hagamos que todos lo vean.',
      campaignDescription:
        'Desde una página web hasta una tienda online o una experiencia NFC: diseñamos una solución que encaje con lo que necesitas.',
      activeBanner: true,
    },
  ],
});
