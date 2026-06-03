import { Outlet, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import { useTheme } from './context/ThemeContext.jsx';

// Routes that manage their own full-height layout (no page scroll).
const FULL_BLEED = ['/plan', '/explore'];

export default function Layout() {
  const { tok } = useTheme();
  const { pathname } = useLocation();
  const fullBleed = FULL_BLEED.includes(pathname);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Roboto, sans-serif',
        background: tok.bg,
        color: tok.text,
        overflow: 'hidden',
      }}
    >
      <NavBar />
      <main
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: fullBleed ? 'hidden' : 'auto',
          overflowX: 'hidden',
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
