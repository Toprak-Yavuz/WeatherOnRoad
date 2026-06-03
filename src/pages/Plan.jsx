import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchField from '../components/SearchField.jsx';
import DepartureToggle from '../components/DepartureToggle.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import WeatherTimeline from '../components/WeatherTimeline.jsx';
import MapPane from '../components/MapPane.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { fetchRoute, sampleRouteGeometry, snapToRoute } from '../utils/routing.js';
import { fetchWeatherForWaypoint } from '../utils/weather.js';
import { reverseGeocode, sleep } from '../utils/geocoding.js';
import { saveTrip } from '../utils/savedTrips.js';
import WXIcon from '../icons/WXIcon.jsx';

const WAYPOINT_COUNT = 6;

function useIsMobile(breakpoint = 720) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < breakpoint);
  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, [breakpoint]);
  return isMobile;
}

// Build { label, shortLabel, lat, lon } from URL params, or null.
function placeFromParams(params, prefix) {
  const lat = parseFloat(params.get(`${prefix}Lat`));
  const lon = parseFloat(params.get(`${prefix}Lon`));
  const label = params.get(`${prefix}Label`);
  if (Number.isFinite(lat) && Number.isFinite(lon) && label) {
    return { label, shortLabel: label.split(',')[0], lat, lon };
  }
  return null;
}

export default function Plan() {
  const { theme, tok } = useTheme();
  const [searchParams] = useSearchParams();

  const [origin, setOrigin] = useState(() => placeFromParams(searchParams, 'o'));
  const [destination, setDestination] = useState(() => placeFromParams(searchParams, 'd'));
  const [departureMode, setDepartureMode] = useState('now');
  const [departureTime, setDepartureTime] = useState(() => {
    const dep = parseInt(searchParams.get('dep'), 10);
    return Number.isFinite(dep) ? dep : Date.now();
  });
  const [route, setRoute] = useState(null);
  // Each waypoint: { lat, lon, arrivalTime, cumulativeSeconds, place, weather, id }
  const [waypoints, setWaypoints] = useState([]);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [routeError, setRouteError] = useState(null);
  const [saved, setSaved] = useState(false);

  const routeAbortRef = useRef(null);
  const weatherAbortRef = useRef(null);
  const isMobile = useIsMobile();

  // If a scheduled departure came from a saved trip, honor it.
  useEffect(() => {
    if (Number.isFinite(parseInt(searchParams.get('dep'), 10))) {
      setDepartureMode('scheduled');
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch route whenever endpoints change
  useEffect(() => {
    if (!origin || !destination) {
      setRoute(null);
      setWaypoints([]);
      setRouteError(null);
      return;
    }

    routeAbortRef.current?.abort();
    const ctrl = new AbortController();
    routeAbortRef.current = ctrl;

    setLoadingRoute(true);
    setRouteError(null);
    setWaypoints([]);

    fetchRoute(origin, destination)
      .then(r => {
        if (ctrl.signal.aborted) return;
        setRoute(r);
      })
      .catch(e => {
        if (ctrl.signal.aborted) return;
        setRouteError(e.message);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoadingRoute(false);
      });

    return () => ctrl.abort();
  }, [origin?.lat, origin?.lon, destination?.lat, destination?.lon]);

  // Sample + fetch weather whenever route or departure changes
  useEffect(() => {
    if (!route || !origin || !destination) return;

    weatherAbortRef.current?.abort();
    const ctrl = new AbortController();
    weatherAbortRef.current = ctrl;

    const effectiveDep = departureMode === 'now' ? Date.now() : departureTime;

    setLoadingWeather(true);
    setWaypoints([]);

    async function run() {
      const pts = sampleRouteGeometry(
        route.geometry, route.distanceMeters, route.durationSeconds,
        effectiveDep, WAYPOINT_COUNT,
      );

      let wps = pts.map((p, i) => ({
        ...p,
        id: Date.now() + i,
        weather: null,
        place: i === 0
          ? (origin.shortLabel || origin.label.split(',')[0])
          : i === pts.length - 1
            ? (destination.shortLabel || destination.label.split(',')[0])
            : null,
      }));

      if (ctrl.signal.aborted) return;
      setWaypoints([...wps]);

      const weatherResults = await Promise.all(
        wps.map(p => fetchWeatherForWaypoint(p.lat, p.lon, p.arrivalTime)),
      );
      if (ctrl.signal.aborted) return;

      wps = wps.map((p, i) => ({ ...p, weather: weatherResults[i] }));
      setWaypoints([...wps]);
      setLoadingWeather(false);

      for (let i = 1; i < wps.length - 1; i++) {
        if (ctrl.signal.aborted) return;
        const name = await reverseGeocode(wps[i].lat, wps[i].lon);
        if (ctrl.signal.aborted) return;
        wps[i] = { ...wps[i], place: name || 'En route' };
        setWaypoints([...wps]);
        if (i < wps.length - 2) await sleep(1100);
      }
    }

    run().catch(e => {
      if (!ctrl.signal.aborted) console.error('Weather/geocode error:', e);
    });

    return () => ctrl.abort();
  }, [route, departureTime, departureMode]);

  // Reset the "saved" confirmation when the trip changes.
  useEffect(() => {
    setSaved(false);
  }, [origin?.lat, origin?.lon, destination?.lat, destination?.lon]);

  async function handleMapClick(clickLat, clickLon) {
    if (!route || waypoints.length < 2) return;

    const effectiveDep = departureMode === 'now' ? Date.now() : departureTime;
    const snapped = snapToRoute(clickLat, clickLon, route.geometry, route.durationSeconds, effectiveDep);
    if (!snapped) return;

    let insertIdx = waypoints.findIndex(w => w.cumulativeSeconds > snapped.cumulativeSeconds);
    if (insertIdx <= 0) return;
    if (insertIdx === -1) insertIdx = waypoints.length - 1;

    const placeholder = { ...snapped, place: null, weather: null, id: Date.now() };

    setWaypoints(prev => {
      const next = [...prev];
      next.splice(insertIdx, 0, placeholder);
      return next;
    });

    const [weather, place] = await Promise.all([
      fetchWeatherForWaypoint(snapped.lat, snapped.lon, snapped.arrivalTime),
      reverseGeocode(snapped.lat, snapped.lon),
    ]);

    setWaypoints(prev =>
      prev.map(w => w === placeholder
        ? { ...w, place: place || 'Custom stop', weather }
        : w,
      ),
    );
  }

  function handleSaveTrip() {
    if (!origin || !destination) return;
    saveTrip({
      origin: { label: origin.label, shortLabel: origin.shortLabel, lat: origin.lat, lon: origin.lon },
      destination: { label: destination.label, shortLabel: destination.shortLabel, lat: destination.lat, lon: destination.lon },
      departureTime: departureMode === 'scheduled' ? departureTime : null,
      distanceMeters: route?.distanceMeters ?? null,
      durationSeconds: route?.durationSeconds ?? null,
    });
    setSaved(true);
  }

  const warningsCount = waypoints.filter(
    w => w.weather?.severity === 'warning' || w.weather?.severity === 'severe',
  ).length;

  const canSave = origin && destination && route && !loadingRoute;

  const panelStyle = isMobile
    ? { width: '100%', height: '50%', flexShrink: 0, display: 'flex', flexDirection: 'column', borderTop: `1px solid ${tok.panelBorder}`, background: tok.panel, overflowY: 'auto' }
    : { width: 430, flexShrink: 0, display: 'flex', flexDirection: 'column', borderRight: `1px solid ${tok.panelBorder}`, background: tok.panel, overflow: 'hidden' };

  const rootStyle = {
    width: '100%', height: '100%',
    display: 'flex',
    flexDirection: isMobile ? 'column-reverse' : 'row',
    background: tok.bg,
    color: tok.text,
    overflow: 'hidden',
  };

  return (
    <div style={rootStyle}>
      <div style={panelStyle}>
        <div style={{ padding: '18px 22px 4px', display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
          <SearchField type="origin" tok={tok} value={origin} onSelect={setOrigin} />
          <SearchField type="destination" tok={tok} value={destination} onSelect={setDestination} />
          <DepartureToggle
            mode={departureMode}
            departureTime={departureTime}
            tok={tok}
            onModeChange={m => {
              setDepartureMode(m);
              if (m === 'now') setDepartureTime(Date.now());
            }}
            onTimeChange={setDepartureTime}
          />
        </div>

        <SummaryCard
          tok={tok}
          distanceMeters={route?.distanceMeters}
          durationSeconds={route?.durationSeconds}
          warningsCount={warningsCount}
          loading={loadingRoute}
          error={routeError}
        />

        {canSave && (
          <div style={{ padding: '0 22px', flexShrink: 0 }}>
            <button
              onClick={handleSaveTrip}
              disabled={saved}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '11px 14px',
                borderRadius: 10,
                border: `1px solid ${tok.divider}`,
                background: saved ? 'transparent' : tok.inputBg,
                color: saved ? tok.muted : tok.primary,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: 'Roboto, sans-serif',
                cursor: saved ? 'default' : 'pointer',
              }}
            >
              <WXIcon name={saved ? 'route' : 'add'} size={18} />
              {saved ? 'Saved to your trips' : 'Save this trip'}
            </button>
          </div>
        )}

        {(waypoints.length > 0 || loadingWeather) && (
          <div style={{
            fontSize: 12, fontWeight: 600, letterSpacing: 0.6,
            color: tok.muted, textTransform: 'uppercase',
            padding: '22px 22px 8px', flexShrink: 0,
          }}>
            Weather along the way
          </div>
        )}

        <WeatherTimeline
          tok={tok}
          theme={theme}
          waypoints={waypoints}
          loading={loadingWeather}
        />
      </div>

      <MapPane
        route={route}
        waypoints={waypoints}
        theme={theme}
        tok={tok}
        onMapClick={handleMapClick}
      />
    </div>
  );
}
