'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { navidadPopup as c } from '@/content/navidad';
import type { Locale } from '@/lib/i18n';

const SEEN_KEY = 'virens-navidad-2026';
const OPEN_DELAY = 3000; // 3 s tras cargar (cliente, 10/12/2026)
const CLOSE_MS = 320;
const END = Date.parse(c.end);
/** Misma condición que decide la imagen: apaisada → horizontal. */
const LANDSCAPE = '(orientation: landscape)';

/**
 * Pop-up de Navidad (10/12/2026, creatividades del cliente). Una vez por
 * visita (sessionStorage), a los 3 s de cargar.
 * Cierra con la X, el fondo o Esc, y el foco vuelve a donde estaba.
 * La imagen se elige al abrir (no hay que descargar las dos): así el pop-up
 * no pesa nada en la carga de la página.
 * `?popup` en la URL lo fuerza siempre, para revisarlo.
 */
export function NavidadPopup({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [wide, setWide] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<Element | null>(null);
  const t = c.text[locale];

  useEffect(() => {
    if (Date.now() > END) return;
    const forced = new URLSearchParams(window.location.search).has('popup');
    try {
      if (!forced && sessionStorage.getItem(SEEN_KEY)) return;
    } catch { /* sin almacenamiento: se muestra igual */ }
    const media = window.matchMedia(LANDSCAPE);
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    const timer = window.setTimeout(() => {
      returnTo.current = document.activeElement;
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* nada */ }
    }, OPEN_DELAY);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener('change', update);
    };
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (returnTo.current instanceof HTMLElement) returnTo.current.focus();
    }, CLOSE_MS);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ focusVisible: false } as FocusOptions);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      // Único control del diálogo: el foco no sale de la X.
      if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus(); }
    };
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open, close]);

  if (!open) return null;
  const img = wide ? c.landscape : c.portrait;

  return (
    <div className="xmas" role="dialog" aria-modal="true" aria-label={t.dialogLabel} data-closing={closing || undefined} onClick={close}>
      <div className="xmas__backdrop" />
      <div className="xmas__card" data-shape={wide ? 'wide' : 'tall'} onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt={img.alt} width={img.width} height={img.height} className="xmas__img" decoding="async" />
        <button ref={closeRef} type="button" className="xmas__close" aria-label={t.close} onClick={close} />
      </div>
    </div>
  );
}
