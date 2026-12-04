/**
 * Datos de contacto y recursos públicos del portafolio.
 * Centralizados aquí para no duplicar URLs entre componentes.
 */
export const profile = {
  fullName: 'Sergio Andrés Serrano Rivero',
  email: 'sandres.0973@gmail.com',
  phone: '+57 3172999470',
  phoneHref: 'tel:+573172999470',
  whatsappBase: 'https://wa.me/573172999470',
  github: 'https://github.com/Sergio0973',
  linkedin: 'https://www.linkedin.com/in/sergio-andres-s-b08b6911b/',
  /**
   * Clave pública de Web3Forms (https://web3forms.com/#start) para envío directo
   * sin salir de la página. Puede definirse en `.env` como VITE_WEB3FORMS_KEY.
   */
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '',
};

/**
 * Hoja de vida (PDF).
 * Copia los archivos en `public/cv/` con estos nombres y cambia `available` a `true`
 * para que los botones de descarga aparezcan en el Hero, Contacto y Footer.
 * Mientras `available` sea `false` no se muestran enlaces rotos.
 */
export const cv = {
  available: false,
  es: '/cv/CV_Sergio_Serrano_ES.pdf',
  en: '/cv/CV_Sergio_Serrano_EN.pdf',
};

