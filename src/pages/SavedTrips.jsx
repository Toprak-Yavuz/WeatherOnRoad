import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { PageContainer, PageTitle } from '../components/content.jsx';
import { loadTrips, deleteTrip } from '../utils/savedTrips.js';
import WXIcon from '../icons/WXIcon.jsx';

function fmtDistance(m) {
  if (!m) return null;
  const km = m / 1000;
  return km >= 100 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

function fmtDuration(s) {
  if (!s) return null;
  const h = Math.floor(s / 3600);
  const min = Math.round((s % 3600) / 60);
  return h > 0 ? `${h} hr ${min} min` : `${min} min`;
}

function tripToParams(t) {
  const p = new URLSearchParams({
    oLabel: t.origin.label,
    oLat: String(t.origin.lat),
    oLon: String(t.origin.lon),
    dLabel: t.destination.label,
    dLat: String(t.destination.lat),
    dLon: String(t.destination.lon),
  });
  if (t.departureTime) p.set('dep', String(t.departureTime));
  return p.toString();
}

export default function SavedTrips() {
  const { tok } = useTheme();
  const navigate = useNavigate();
  const [trips, setTrips] = useState(() => loadTrips());

  function handleDelete(id) {
    setTrips(deleteTrip(id));
  }

  return (
    <PageContainer>
      <PageTitle sub="Trips you've saved from the planner. They live in this browser only — nothing is sent anywhere.">
        Saved Trips
      </PageTitle>

      {trips.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '56px 24px',
            border: `1px dashed ${tok.outline}`,
            borderRadius: 18,
            color: tok.muted,
          }}
        >
          <WXIcon name="route" size={34} color={tok.muted} />
          <h2 style={{ fontSize: 19, fontWeight: 600, color: tok.text, margin: '16px 0 6px' }}>No saved trips yet</h2>
          <p style={{ fontSize: 14, margin: '0 auto 22px', maxWidth: 360, lineHeight: 1.5 }}>
            Plan a route, then tap “Save this trip” to keep it here for quick access later.
          </p>
          <Link
            to="/plan"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
              padding: '11px 20px', borderRadius: 12, background: tok.primary,
              color: tok.bg === '#ffffff' ? '#ffffff' : '#131316', fontSize: 14, fontWeight: 600,
            }}
          >
            <WXIcon name="add" size={18} color={tok.bg === '#ffffff' ? '#ffffff' : '#131316'} />
            Plan a trip
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {trips.map(t => (
            <div
              key={t.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: 18,
                background: tok.cardBg,
                border: `1px solid ${tok.divider}`,
                borderRadius: 16,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, fontWeight: 600, color: tok.text }}>
                  <span style={{ width: 10, height: 10, borderRadius: 99, background: tok.primary, flexShrink: 0 }} />
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.origin.shortLabel || t.origin.label.split(',')[0]}
                  </span>
                  <WXIcon name="expand_more" size={16} color={tok.muted} style={{ transform: 'rotate(-90deg)' }} />
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: tok.destination, flexShrink: 0 }} />
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.destination.shortLabel || t.destination.label.split(',')[0]}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: tok.muted, marginTop: 6, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  {fmtDistance(t.distanceMeters) && <span>{fmtDistance(t.distanceMeters)}</span>}
                  {fmtDuration(t.durationSeconds) && <span>{fmtDuration(t.durationSeconds)}</span>}
                  {t.departureTime && (
                    <span>Departs {new Date(t.departureTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => navigate(`/plan?${tripToParams(t)}`)}
                style={{
                  flexShrink: 0, padding: '9px 16px', borderRadius: 10, border: 'none',
                  background: tok.primary, color: tok.bg === '#ffffff' ? '#ffffff' : '#131316',
                  fontSize: 14, fontWeight: 600, fontFamily: 'Roboto, sans-serif', cursor: 'pointer',
                }}
              >
                Open
              </button>
              <button
                onClick={() => handleDelete(t.id)}
                aria-label="Delete trip"
                style={{
                  flexShrink: 0, width: 38, height: 38, borderRadius: 10,
                  border: `1px solid ${tok.divider}`, background: 'transparent',
                  color: tok.muted, cursor: 'pointer', display: 'grid', placeItems: 'center',
                }}
              >
                <WXIcon name="close" size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </PageContainer>
  );
}
