import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import WXIcon from '../icons/WXIcon.jsx';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/plan', label: 'Plan' },
  { to: '/explore', label: 'Map Explorer' },
  { to: '/saved', label: 'Saved Trips' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const { theme, tok, toggleTheme } = useTheme();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 22px',
        height: 58,
        flexShrink: 0,
        background: tok.panel,
        borderBottom: `1px solid ${tok.panelBorder}`,
        zIndex: 3000,
      }}
    >
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        <WXIcon name="trip_origin" size={22} color={tok.primary} />
        <span style={{ fontSize: 19, fontWeight: 600, color: tok.text, whiteSpace: 'nowrap' }}>
          WeatherOnRoad
        </span>
      </Link>

      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginLeft: 12,
          overflowX: 'auto',
          flex: 1,
          scrollbarWidth: 'none',
        }}
      >
        {LINKS.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            style={({ isActive }) => ({
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              whiteSpace: 'nowrap',
              padding: '8px 14px',
              borderRadius: 10,
              color: isActive ? tok.primary : tok.muted,
              background: isActive ? (theme === 'dark' ? 'rgba(168,199,250,0.12)' : 'rgba(26,115,232,0.10)') : 'transparent',
              transition: 'background 0.15s, color 0.15s',
            })}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        style={{
          flexShrink: 0,
          width: 40,
          height: 40,
          borderRadius: 99,
          border: 'none',
          background: 'transparent',
          display: 'grid',
          placeItems: 'center',
          color: tok.muted,
          cursor: 'pointer',
        }}
      >
        <WXIcon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} size={20} />
      </button>
    </header>
  );
}
