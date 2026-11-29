import { useEffect } from 'react';

/**
 * The phone frame of one screen. The design draws each screen at
 * 390 × 844 px; here the frame fills the viewport height and is at
 * most one phone wide (see `.screen` in global.css). Absolute layers
 * inside (scroll area, bottom bar) keep the design's positions.
 */
export default function Screen({ name, title, style, children }) {
  const background = style?.background;

  useEffect(() => {
    document.title = title ? `${title} | Mashraf` : 'Mashraf';
  }, [title]);

  useEffect(() => {
    if (!background) return undefined;
    const prev = document.body.style.background;
    document.body.style.background = background;
    const meta = document.querySelector('meta[name="theme-color"]');
    const prevTheme = meta?.getAttribute('content');
    if (meta && background.startsWith('#')) meta.setAttribute('content', background);
    return () => {
      document.body.style.background = prev;
      if (meta && prevTheme) meta.setAttribute('content', prevTheme);
    };
  }, [background]);

  return (
    <div className={`screen s-${name}`} style={style}>
      {children}
    </div>
  );
}
