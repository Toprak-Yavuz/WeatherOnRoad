import { useTheme } from '../context/ThemeContext.jsx';

// Centered, scrollable content wrapper for the non-map pages.
export function PageContainer({ children, maxWidth = 880 }) {
  return (
    <div style={{ width: '100%', minHeight: '100%', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth, padding: '40px 24px 72px' }}>{children}</div>
    </div>
  );
}

export function PageTitle({ children, sub }) {
  const { tok } = useTheme();
  return (
    <header style={{ marginBottom: 28 }}>
      <h1 style={{ fontSize: 34, fontWeight: 700, color: tok.text, lineHeight: 1.15, margin: 0 }}>
        {children}
      </h1>
      {sub && (
        <p style={{ fontSize: 17, color: tok.muted, marginTop: 10, lineHeight: 1.5, maxWidth: 620 }}>
          {sub}
        </p>
      )}
    </header>
  );
}

export function Card({ children, style }) {
  const { tok } = useTheme();
  return (
    <div
      style={{
        background: tok.cardBg,
        border: `1px solid ${tok.divider}`,
        borderRadius: 16,
        padding: 22,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({ children }) {
  const { tok } = useTheme();
  return (
    <h2 style={{ fontSize: 20, fontWeight: 600, color: tok.text, margin: '36px 0 14px' }}>
      {children}
    </h2>
  );
}
