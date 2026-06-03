const CLOUD = 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z';

const GLYPHS = {
  sunny: (
    <g>
      <circle cx="12" cy="12" r="5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="12" y1="1.5" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22.5" />
        <line x1="1.5" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22.5" y2="12" />
        <line x1="4.2" y1="4.2" x2="6" y2="6" /><line x1="18" y1="18" x2="19.8" y2="19.8" />
        <line x1="19.8" y1="4.2" x2="18" y2="6" /><line x1="6" y1="18" x2="4.2" y2="19.8" />
      </g>
    </g>
  ),
  partly_cloudy_day: (
    <g>
      <g transform="translate(2,1)">
        <circle cx="6.5" cy="6.5" r="3.2" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <line x1="6.5" y1="0.5" x2="6.5" y2="2" />
          <line x1="0.8" y1="6.5" x2="2.3" y2="6.5" />
          <line x1="2.4" y1="2.4" x2="3.5" y2="3.5" />
          <line x1="10.6" y1="2.4" x2="9.5" y2="3.5" />
        </g>
      </g>
      <g transform="translate(3,7) scale(0.78)"><path d={CLOUD} fill="currentColor" /></g>
    </g>
  ),
  cloudy: <g transform="translate(0,1) scale(0.92)"><path d={CLOUD} fill="currentColor" /></g>,
  rainy: (
    <g>
      <g transform="translate(2,0) scale(0.8)"><path d={CLOUD} fill="currentColor" /></g>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="8" y1="17.5" x2="6.5" y2="21" />
        <line x1="13" y1="17.5" x2="11.5" y2="21" />
        <line x1="18" y1="17.5" x2="16.5" y2="21" />
      </g>
    </g>
  ),
  foggy: (
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="7" x2="18" y2="7" /><line x1="6" y1="11" x2="21" y2="11" />
      <line x1="3" y1="15" x2="18" y2="15" /><line x1="6" y1="19" x2="19" y2="19" />
    </g>
  ),
  weather_snowy: (
    <g>
      <g transform="translate(2,0) scale(0.8)"><path d={CLOUD} fill="currentColor" /></g>
      <g fill="currentColor">
        <circle cx="7.5" cy="19" r="1.4" />
        <circle cx="12" cy="20.5" r="1.4" />
        <circle cx="16.5" cy="19" r="1.4" />
      </g>
    </g>
  ),
  thunderstorm: (
    <g>
      <g transform="translate(2,-1) scale(0.8)"><path d={CLOUD} fill="currentColor" /></g>
      <path d="M13 15l-4 5h2.5l-1 3 4-5h-2.5z" fill="currentColor" />
    </g>
  ),
  air: (
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
      <path d="M3 8h9a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M3 12h13a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3 16h7a2 2 0 1 1-2 2" />
    </g>
  ),
  ac_unit: (
    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="4" y1="7.5" x2="20" y2="16.5" />
      <line x1="20" y1="7.5" x2="4" y2="16.5" />
      <g strokeWidth="1.6">
        <path d="M12 3l-2 2M12 3l2 2M12 21l-2-2M12 21l2-2" />
      </g>
    </g>
  ),
  trip_origin: (
    <g>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
    </g>
  ),
  schedule: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </g>
  ),
  straighten: (
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="8.5" x2="3" y2="15.5" />
      <line x1="21" y1="8.5" x2="21" y2="15.5" />
      <line x1="12" y1="9.5" x2="12" y2="14.5" />
    </g>
  ),
  warning: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5 21.5 20.5 H2.5 Z" />
      <line x1="12" y1="10" x2="12" y2="14.5" />
      <circle cx="12" cy="17.6" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  add: (
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </g>
  ),
  remove: (
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </g>
  ),
  dark_mode: <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36A6 6 0 0 1 13.36 3.1 9.06 9.06 0 0 0 12 3z" fill="currentColor" />,
  light_mode: (
    <g>
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
        <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
        <line x1="4.9" y1="4.9" x2="6.3" y2="6.3" /><line x1="17.7" y1="17.7" x2="19.1" y2="19.1" />
        <line x1="19.1" y1="4.9" x2="17.7" y2="6.3" /><line x1="6.3" y1="17.7" x2="4.9" y2="19.1" />
      </g>
    </g>
  ),
  explore: (
    <g>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z" fill="currentColor" />
    </g>
  ),
  route: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="18.5" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="18" cy="5.5" r="2.2" fill="currentColor" stroke="none" />
      <path d="M6 16.3V11a3 3 0 0 1 3-3h3a3 3 0 0 0 3-3" />
    </g>
  ),
  near_me: <path d="M3 11l18-8-8 18-2-8z" fill="currentColor" />,
  search: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="6.5" />
      <line x1="16" y1="16" x2="21" y2="21" />
    </g>
  ),
  expand_more: (
    <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  close: (
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </g>
  ),
};

export default function WXIcon({ name, size = 24, color, style = {} }) {
  const glyph = GLYPHS[name] || null;
  const col = color || style.color || 'currentColor';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        flexShrink: 0,
        color: col,
        overflow: 'visible',
        ...style,
      }}
    >
      {glyph}
    </svg>
  );
}
