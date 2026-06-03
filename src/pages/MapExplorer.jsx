import { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, useMap, useMapEvents } from 'react-leaflet';
import { useTheme } from '../context/ThemeContext.jsx';
import { fetchWeatherForWaypoint } from '../utils/weather.js';
import { reverseGeocode } from '../utils/geocoding.js';
import { SEV } from '../tokens.js';
import WXIcon from '../icons/WXIcon.jsx';

const LIGHT_TILES = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};
const DARK_TILES = {
  url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
};

function ClickHandler({ onClick }) {
  useMapEvents({ click(e) { onClick(e.latlng.lat, e.latlng.lng); } });
  return null;
}

function ZoomControls({ tok }) {
  const map = useMap();
  const btn = {
    width: 40, height: 40, border: 'none', background: tok.panel,
    display: 'grid', placeItems: 'center', color: tok.text, cursor: 'pointer',
  };
  return (
    <div
      onMouseDown={e => e.stopPropagation()}
      style={{
        position: 'absolute', right: 16, bottom: 16, zIndex: 1000,
        display: 'flex', flexDirection: 'column', borderRadius: 10, overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,.3)',
      }}
    >
      <button onClick={() => map.zoomIn()} aria-label="Zoom in" style={btn}><WXIcon name="add" size={20} /></button>
      <button onClick={() => map.zoomOut()} aria-label="Zoom out" style={{ ...btn, borderTop: `1px solid ${tok.divider}` }}><WXIcon name="remove" size={20} /></button>
    </div>
  );
}

function InfoRow({ icon, label, value, tok }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <WXIcon name={icon} size={18} color={tok.muted} />
      <span style={{ fontSize: 13, color: tok.muted, flex: 1 }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: tok.text }}>{value}</span>
    </div>
  );
}

export default function MapExplorer() {
  const { theme, tok } = useTheme();
  const dark = theme === 'dark';
  const tiles = dark ? DARK_TILES : LIGHT_TILES;

  const [point, setPoint] = useState(null); // { lat, lon }
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleClick(lat, lon) {
    setPoint({ lat, lon });
    setPlace(null);
    setWeather(null);
    setLoading(true);
    const [w, p] = await Promise.all([
      fetchWeatherForWaypoint(lat, lon, Date.now()),
      reverseGeocode(lat, lon),
    ]);
    setWeather(w);
    setPlace(p || 'Selected point');
    setLoading(false);
  }

  const sevColor = weather ? SEV[weather.severity][dark ? 'dark' : 'light'] : tok.primary;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <MapContainer
        center={[39.5, -98.35]}
        zoom={4}
        zoomControl={false}
        style={{ width: '100%', height: '100%', cursor: 'crosshair' }}
      >
        <TileLayer key={theme} url={tiles.url} attribution={tiles.attribution} />
        <ClickHandler onClick={handleClick} />
        {point && (
          <CircleMarker
            center={[point.lat, point.lon]}
            radius={9}
            pathOptions={{ color: '#ffffff', weight: 3, fillColor: sevColor, fillOpacity: 1 }}
          />
        )}
        <ZoomControls tok={tok} />
      </MapContainer>

      {/* Result / hint card */}
      <div
        style={{
          position: 'absolute', top: 16, left: 16, zIndex: 1000,
          width: 300, maxWidth: 'calc(100% - 32px)',
          background: tok.panel, border: `1px solid ${tok.panelBorder}`,
          borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,.18)',
          padding: 18,
        }}
      >
        {!point ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <WXIcon name="explore" size={20} color={tok.primary} />
              <span style={{ fontSize: 16, fontWeight: 600, color: tok.text }}>Map Explorer</span>
            </div>
            <p style={{ fontSize: 13.5, color: tok.muted, margin: 0, lineHeight: 1.5 }}>
              Click anywhere on the map to see the current weather at that spot.
            </p>
          </>
        ) : loading ? (
          <div style={{ fontSize: 14, color: tok.muted }}>Loading weather…</div>
        ) : weather ? (
          <>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', color: tok.muted }}>
              {place}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '10px 0 14px' }}>
              <WXIcon name={weather.icon} size={40} color={sevColor} />
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, color: tok.text, lineHeight: 1 }}>{weather.tempC}°C</div>
                <div style={{ fontSize: 14, color: tok.muted, marginTop: 2 }}>{weather.conditionLabel}</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <InfoRow icon="rainy" label="Precipitation" value={`${weather.precipMm} mm`} tok={tok} />
              <InfoRow icon="air" label="Wind" value={`${Math.round(weather.windKmh)} km/h`} tok={tok} />
              <InfoRow icon="air" label="Gusts" value={`${Math.round(weather.gustKmh)} km/h`} tok={tok} />
              <InfoRow icon="foggy" label="Visibility" value={`${(weather.visibilityM / 1000).toFixed(1)} km`} tok={tok} />
            </div>
          </>
        ) : (
          <div style={{ fontSize: 14, color: tok.destination }}>Couldn't load weather for that point.</div>
        )}
      </div>
    </div>
  );
}
