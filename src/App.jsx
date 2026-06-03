import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import Plan from './pages/Plan.jsx';
import MapExplorer from './pages/MapExplorer.jsx';
import SavedTrips from './pages/SavedTrips.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="plan" element={<Plan />} />
            <Route path="explore" element={<MapExplorer />} />
            <Route path="saved" element={<SavedTrips />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}
