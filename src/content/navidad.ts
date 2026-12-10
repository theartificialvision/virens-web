import type { Locale } from '@/lib/i18n';

/**
 * Pop-up de Navidad 2026 (10/12/2026). Las dos creatividades del cliente ya
 * llevan el texto en español e inglés, así que el pop-up es solo la imagen.
 * `alt`: transcripción literal de cada imagen (no reformular).
 * Deja de montarse a partir de `end`.
 *
 * Vacaciones del 24/12/2026 al 4/1/2027. Se deja de mostrar el 3/1/2027 a
 * las 23:59, hora de España (cliente, 10/12/2026).
 */
export const navidadPopup = {
  source: 'literal',
  end: '2027-01-03T23:59:00+01:00',
  /** Horizontal en pantallas apaisadas; vertical en móvil y tableta en vertical. */
  landscape: {
    src: '/img/navidad/navidad-2026-horizontal.webp',
    width: 2000,
    height: 1167,
    alt: 'Virens Labs. Experts in food supplements. Nuestros mejores deseos de felicidad, bienestar y prosperidad. Feliz Navidad. Our warmest wishes for happiness, well-being and prosperity. Merry Christmas. Cerrado por vacaciones de Navidad del 24 al 4. Closed for the Christmas holidays from the 24th to the 4th.',
  },
  portrait: {
    src: '/img/navidad/navidad-2026-movil.webp',
    width: 1524,
    height: 2000,
    alt: 'Virens Labs. Experts in food supplements. Nuestros mejores deseos de felicidad, bienestar y prosperidad. Feliz Navidad. Our warmest wishes for happiness, well-being and prosperity. Merry Christmas. Cerrado por vacaciones de Navidad del 24 al 4. Closed for the Christmas holidays from the 24th to the 4th.',
  },
  text: {
    es: { dialogLabel: 'Feliz Navidad — Virens Labs', close: 'Cerrar' },
    en: { dialogLabel: 'Merry Christmas — Virens Labs', close: 'Close' },
  } satisfies Record<Locale, { dialogLabel: string; close: string }>,
} as const;
