import { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, useMap, useMapEvents } from 'react-leaflet';
import WXIcon from '../icons/WXIcon.jsx';
import { SEV } from '../utils/severity.js';

const LIGHT_TILES = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};
const DARK_TILES = {
  url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
};

function RouteControl({ geometry }) {
  const map = useMap();
  useEffect(() => {
    if (!geometry?.length) return;
    const bounds = geometry.map(([lon, lat]) => [lat, lon]);
    map.fitBounds(bounds, { padding: [48, 48] });
  }, [geometry, map]);
  return null;
}

function ClickHandler({ onMapClick, hasRoute }) {
  useMapEvents({
    click(e) {
      if (hasRoute) onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function ZoomControls({ tok }) {
  const map = useMap();
  return (
    <div
      onMouseDown={e => e.stopPropagation()}
      style={{
        position: 'absolute', right: 16, bottom: 16, zIndex: 1000,
        display: 'flex', flexDirection: 'column',
        borderRadius: 10, overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,.3)',
      }}
    >
      <button
        onClick={() => map.zoomIn()}
        aria-label="Zoom in"
        style={{
          width: 40, height: 40, border: 'none', background: tok.panel,
          display: 'grid', placeItems: 'center',
          color: tok.text, cursor: 'pointer',
        }}
      >
        <WXIcon name="add" size={20} />
      </button>
      <button
        onClick={() => map.zoomOut()}
        aria-label="Zoom out"
        style={{
          width: 40, height: 40, border: 'none', background: tok.panel,
          borderTop: `1px solid ${tok.divider}`,
          display: 'grid', placeItems: 'center',
          color: tok.text, cursor: 'pointer',
        }}
      >
        <WXIcon name="remove" size={20} />
      </button>
    </div>
  );
}

function ClickHint({ tok, hasRoute }) {
  if (!hasRoute) return null;
  return (
    <div style={{
      position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
      zIndex: 1000, pointerEvents: 'none',
      background: tok.panel, color: tok.muted,
      fontSize: 12, fontWeight: 500,
      padding: '6px 14px', borderRadius: 99,
      boxShadow: '0 1px 4px rgba(0,0,0,.2)',
      whiteSpace: 'nowrap',
    }}>
      Click the map to add a stop
    </div>
  );
}

export default function MapPane({ route, waypoints, theme, tok, onMapClick }) {
  const dark = theme === 'dark';
  const tiles = dark ? DARK_TILES : LIGHT_TILES;
  const routeLatLngs = route?.geometry?.map(([lon, lat]) => [lat, lon]) || [];
  const hasRoute = routeLatLngs.length > 1;

  return (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
      <MapContainer
        center={[39.5, -98.35]}
        zoom={4}
        zoomControl={false}
        style={{ width: '100%', height: '100%', cursor: hasRoute ? 'crosshair' : 'grab' }}
        attributionControl={true}
      >
        <TileLayer key={theme} url={tiles.url} attribution={tiles.attribution} />

        {route && <RouteControl geometry={route.geometry} />}
        <ClickHandler onMapClick={onMapClick} hasRoute={hasRoute} />

        {hasRoute && (
          <>
            <Polyline
              positions={routeLatLngs}
              pathOptions={{ color: tok.routeCasing, weight: 13, lineCap: 'round', lineJoin: 'round' }}
            />
            <Polyline
              positions={routeLatLngs}
              pathOptions={{ color: tok.routeLine, weight: 7, lineCap: 'round', lineJoin: 'round' }}
            />
          </>
        )}

        {waypoints.map((wp, i) => {
          const w = wp.weather;
          const isOrigin = i === 0;
          const isDest = i === waypoints.length - 1;
          const sev = w?.severity || 'ok';

          const fillColor = isOrigin
            ? tok.primary
            : isDest
              ? tok.destination
              : SEV[sev][dark ? 'dark' : 'light'];

          const radius = isOrigin || isDest ? 9 : 6.5;
          const okDot = sev === 'ok' && !isOrigin && !isDest;

          return (
            <CircleMarker
              key={wp.id ?? i}
              center={[wp.lat, wp.lon]}
              radius={radius}
              pathOptions={{
                color: '#ffffff',
                weight: isOrigin || isDest ? 3 : 2.5,
                fillColor: okDot ? (dark ? '#9aa0a6' : '#ffffff') : fillColor,
                fillOpacity: 1,
                stroke: true,
              }}
            />
          );
        })}

        <ZoomControls tok={tok} />
      </MapContainer>

      <ClickHint tok={tok} hasRoute={hasRoute} />
    </div>
  );
}
