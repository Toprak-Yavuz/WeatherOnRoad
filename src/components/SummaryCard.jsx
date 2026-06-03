import WXIcon from '../icons/WXIcon.jsx';

function formatDistance(meters) {
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function Stat({ icon, value, label, color, tok }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: color || tok.text, whiteSpace: 'nowrap' }}>
        <WXIcon name={icon} size={18} />
        <span style={{ fontSize: 19, fontWeight: 600 }}>{value}</span>
      </div>
      <span style={{ fontSize: 12, color: tok.muted, whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  );
}

function SkeletonBar({ w, tok }) {
  return (
    <div style={{ width: w, height: 14, borderRadius: 6, background: tok.divider }} />
  );
}

export default function SummaryCard({ tok, distanceMeters, durationSeconds, warningsCount, loading, error }) {
  if (!distanceMeters && !loading && !error) return null;

  return (
    <div style={{
      margin: '18px 22px 0',
      padding: '20px 22px',
      background: tok.cardBg,
      borderRadius: 16,
      flexShrink: 0,
    }}>
      {loading ? (
        <div style={{ display: 'flex', gap: 26 }}>
          {[80, 70, 60].map((w, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <SkeletonBar w={w} tok={tok} />
              <SkeletonBar w={40} tok={tok} />
            </div>
          ))}
        </div>
      ) : error ? (
        <div style={{ fontSize: 13, color: '#d93025' }}>{error}</div>
      ) : (
        <div style={{ display: 'flex', gap: 26 }}>
          <Stat tok={tok} icon="straighten" value={formatDistance(distanceMeters)} label="Distance" />
          <Stat tok={tok} icon="schedule" value={formatDuration(durationSeconds)} label="Drive time" />
          <Stat
            tok={tok}
            icon="warning"
            value={warningsCount}
            label="Warnings"
            color={warningsCount > 0 ? '#f29900' : tok.text}
          />
        </div>
      )}
    </div>
  );
}
