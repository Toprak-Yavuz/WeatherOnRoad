import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { PageContainer, Card } from '../components/content.jsx';
import WXIcon from '../icons/WXIcon.jsx';

const FEATURES = [
  { icon: 'route', title: 'Real driving routes', body: 'Enter a start and end point and we draw the actual road route with distance and drive time.' },
  { icon: 'schedule', title: 'Timed to your arrival', body: 'Weather is matched to the hour you will actually reach each point along the way.' },
  { icon: 'warning', title: 'Severity at a glance', body: 'Snow, storms, heavy rain, fog and high winds are flagged so you can plan around them.' },
  { icon: 'explore', title: 'No account, no keys', body: 'Built entirely on free, open APIs. Nothing to sign up for and nothing to install.' },
];

function CTAButton({ to, children, primary }) {
  const { tok } = useTheme();
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        textDecoration: 'none',
        padding: '13px 22px',
        borderRadius: 12,
        fontSize: 15,
        fontWeight: 600,
        background: primary ? tok.primary : 'transparent',
        color: primary ? (tok.bg === '#ffffff' ? '#ffffff' : '#131316') : tok.text,
        border: primary ? 'none' : `1px solid ${tok.outline}`,
      }}
    >
      {children}
    </Link>
  );
}

export default function Home() {
  const { tok } = useTheme();
  return (
    <PageContainer maxWidth={960}>
      <section style={{ textAlign: 'center', padding: '32px 0 12px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 99,
            background: tok.cardBg,
            border: `1px solid ${tok.divider}`,
            color: tok.muted,
            fontSize: 13,
            fontWeight: 500,
            marginBottom: 22,
          }}
        >
          <WXIcon name="near_me" size={15} color={tok.primary} />
          Know the weather before you drive
        </div>

        <h1 style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.1, color: tok.text, margin: '0 auto', maxWidth: 720 }}>
          Plan your road trip around the weather you'll actually meet
        </h1>
        <p style={{ fontSize: 18, color: tok.muted, lineHeight: 1.55, maxWidth: 600, margin: '18px auto 30px' }}>
          WeatherOnRoad maps your driving route and shows the forecast at each stop along the way,
          timed to your estimated arrival. No surprises on the road.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <CTAButton to="/plan" primary>
            <WXIcon name="route" size={18} color={tok.bg === '#ffffff' ? '#ffffff' : '#131316'} />
            Plan a trip
          </CTAButton>
          <CTAButton to="/explore">
            <WXIcon name="explore" size={18} />
            Explore the map
          </CTAButton>
        </div>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: 16,
          marginTop: 48,
        }}
      >
        {FEATURES.map(f => (
          <Card key={f.title}>
            <WXIcon name={f.icon} size={26} color={tok.primary} />
            <h3 style={{ fontSize: 16, fontWeight: 600, color: tok.text, margin: '14px 0 6px' }}>{f.title}</h3>
            <p style={{ fontSize: 14, color: tok.muted, lineHeight: 1.5, margin: 0 }}>{f.body}</p>
          </Card>
        ))}
      </section>

      <section
        style={{
          marginTop: 40,
          textAlign: 'center',
          padding: '36px 24px',
          borderRadius: 18,
          background: tok.cardBg,
          border: `1px solid ${tok.divider}`,
        }}
      >
        <h2 style={{ fontSize: 24, fontWeight: 700, color: tok.text, margin: 0 }}>Ready to hit the road?</h2>
        <p style={{ fontSize: 15, color: tok.muted, margin: '10px auto 22px', maxWidth: 460, lineHeight: 1.5 }}>
          Pick your start and destination and see the full weather picture for your drive.
        </p>
        <CTAButton to="/plan" primary>Start planning</CTAButton>
      </section>
    </PageContainer>
  );
}
