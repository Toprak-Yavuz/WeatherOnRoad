import { useTheme } from '../context/ThemeContext.jsx';
import { PageContainer, PageTitle, Card, SectionHeading } from '../components/content.jsx';
import WXIcon from '../icons/WXIcon.jsx';

const STEPS = [
  { icon: 'search', title: 'Geocode', body: 'Your start and destination are turned into coordinates using OpenStreetMap Nominatim.' },
  { icon: 'route', title: 'Route', body: 'OSRM finds the driving route, total distance and estimated drive time.' },
  { icon: 'straighten', title: 'Sample', body: 'The route is split into evenly spaced waypoints, each with its own estimated arrival time.' },
  { icon: 'partly_cloudy_day', title: 'Forecast', body: 'Open-Meteo returns the hourly forecast at each waypoint for the hour you arrive.' },
  { icon: 'warning', title: 'Classify', body: 'Each stop is scored ok / info / warning / severe based on precipitation, wind, visibility and conditions.' },
];

const APIS = [
  { name: 'Nominatim', purpose: 'Place search & reverse geocoding', url: 'openstreetmap.org' },
  { name: 'OSRM', purpose: 'Driving routes & timing', url: 'project-osrm.org' },
  { name: 'Open-Meteo', purpose: 'Hourly weather forecasts', url: 'open-meteo.com' },
];

export default function About() {
  const { tok } = useTheme();
  return (
    <PageContainer>
      <PageTitle sub="WeatherOnRoad is a free road-trip weather planner. Tell it where you're driving from and to, and it shows the weather you'll encounter along the way — timed to when you'll actually be there.">
        About WeatherOnRoad
      </PageTitle>

      <Card>
        <p style={{ fontSize: 15, color: tok.text, lineHeight: 1.6, margin: 0 }}>
          Most weather apps tell you the forecast for a single place right now. But a road trip moves
          through many places over many hours. WeatherOnRoad follows your actual driving route and
          lines up the forecast with your estimated arrival at each point — so you can see the snow
          over the mountains or the storm three hours down the highway before you set off.
        </p>
      </Card>

      <SectionHeading>How it works</SectionHeading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {STEPS.map((s, i) => (
          <div
            key={s.title}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 14,
              padding: 16,
              background: tok.cardBg,
              border: `1px solid ${tok.divider}`,
              borderRadius: 14,
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 38,
                height: 38,
                borderRadius: 10,
                display: 'grid',
                placeItems: 'center',
                background: tok.inputBg,
                color: tok.primary,
              }}
            >
              <WXIcon name={s.icon} size={20} color={tok.primary} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: tok.text }}>
                {i + 1}. {s.title}
              </div>
              <div style={{ fontSize: 14, color: tok.muted, marginTop: 3, lineHeight: 1.5 }}>{s.body}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionHeading>Built on open data</SectionHeading>
      <p style={{ fontSize: 14, color: tok.muted, lineHeight: 1.6, marginBottom: 16 }}>
        Everything runs on free, key-less, open APIs. There is no backend, no account and no tracking —
        the whole app is static and runs in your browser.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {APIS.map(a => (
          <Card key={a.name}>
            <div style={{ fontSize: 15, fontWeight: 600, color: tok.text }}>{a.name}</div>
            <div style={{ fontSize: 13, color: tok.muted, marginTop: 4, lineHeight: 1.4 }}>{a.purpose}</div>
            <div style={{ fontSize: 12, color: tok.primary, marginTop: 8 }}>{a.url}</div>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
