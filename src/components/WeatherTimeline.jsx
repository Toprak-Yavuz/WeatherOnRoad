import WXIcon from '../icons/WXIcon.jsx';
import { SEV } from '../utils/severity.js';

function formatTime(epochMs) {
  return new Date(epochMs).toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  });
}

function SkeletonRow({ tok, isLast }) {
  return (
    <div style={{ display: 'flex', gap: 14, padding: '10px 8px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 16 }}>
        <span style={{ width: 11, height: 11, borderRadius: 99, background: tok.divider, flexShrink: 0 }} />
        {!isLast && <span style={{ flex: 1, width: 2, background: tok.divider, marginTop: 3 }} />}
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 8 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ width: 100, height: 12, borderRadius: 6, background: tok.divider }} />
          <div style={{ width: 130, height: 10, borderRadius: 6, background: tok.divider }} />
        </div>
        <div style={{ width: 26, height: 26, borderRadius: 6, background: tok.divider }} />
        <div style={{ width: 36, height: 14, borderRadius: 6, background: tok.divider }} />
      </div>
    </div>
  );
}

export default function WeatherTimeline({ tok, theme, waypoints, loading }) {
  const dark = theme === 'dark';
  const SKELETON_COUNT = 5;

  if (loading && waypoints.length === 0) {
    return (
      <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', overflowY: 'auto', flex: 1 }}>
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <SkeletonRow key={i} tok={tok} isLast={i === SKELETON_COUNT - 1} />
        ))}
      </div>
    );
  }

  if (waypoints.length === 0) return null;

  return (
    <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', overflowY: 'auto', flex: 1 }}>
      {waypoints.map((wp, i) => {
        const w = wp.weather;
        const isOrigin = i === 0;
        const isDest = i === waypoints.length - 1;
        const sev = w?.severity || 'ok';
        const sevColor = SEV[sev][dark ? 'dark' : 'light'];

        const nodeColor = isOrigin
          ? (dark ? '#a8c7fa' : '#1a73e8')
          : isDest
            ? (dark ? '#f2837b' : '#d93025')
            : sevColor;

        return (
          <div key={wp.id ?? i} style={{ display: 'flex', gap: 14, padding: '10px 8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 16, flexShrink: 0 }}>
              <span style={{ width: 11, height: 11, borderRadius: 99, background: nodeColor, flexShrink: 0 }} />
              {i < waypoints.length - 1 && (
                <span style={{ flex: 1, width: 2, background: tok.divider, marginTop: 3 }} />
              )}
            </div>

            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, color: tok.text }}>
                  {wp.place || '—'}
                </div>
                <div style={{ fontSize: 13, color: tok.muted }}>
                  {formatTime(wp.arrivalTime)}
                  {w ? ` · ${w.conditionLabel}` : ''}
                </div>
              </div>

              {w ? (
                <WXIcon name={w.icon} size={26} color={sevColor} />
              ) : (
                <div style={{ width: 26, height: 26, borderRadius: 6, background: tok.divider }} />
              )}

              <span style={{ fontSize: 17, fontWeight: 500, width: 44, textAlign: 'right', color: tok.text, flexShrink: 0 }}>
                {w ? `${w.tempC}°` : '—'}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
