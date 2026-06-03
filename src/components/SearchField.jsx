import { useState, useEffect, useRef } from 'react';
import { searchPlaces } from '../utils/geocoding.js';
import WXIcon from '../icons/WXIcon.jsx';

export default function SearchField({ type, tok, onSelect, value, disabled }) {
  const isOrigin = type === 'origin';
  const [inputVal, setInputVal] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setInputVal(value?.shortLabel || value?.label?.split(',')[0] || '');
  }, [value]);

  useEffect(() => {
    function handler(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function handleChange(e) {
    const q = e.target.value;
    setInputVal(q);
    clearTimeout(timerRef.current);
    if (q.length < 2) { setSuggestions([]); setIsOpen(false); return; }
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      const results = await searchPlaces(q);
      setSuggestions(results);
      setIsOpen(results.length > 0);
      setLoading(false);
    }, 500);
  }

  function handleSelect(place) {
    setInputVal(place.shortLabel || place.label.split(',')[0]);
    setSuggestions([]);
    setIsOpen(false);
    onSelect(place);
  }

  function handleClear(e) {
    e.stopPropagation();
    setInputVal('');
    setSuggestions([]);
    setIsOpen(false);
    onSelect(null);
  }

  const dotStyle = isOrigin
    ? { borderRadius: 99, background: tok.primary }
    : { borderRadius: 2, background: tok.destination };

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 14px', borderRadius: 12,
        background: tok.inputBg,
        transition: 'background 0.2s',
      }}>
        <span style={{ width: 12, height: 12, flexShrink: 0, ...dotStyle }} />
        <input
          value={inputVal}
          onChange={handleChange}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          placeholder={isOrigin ? 'Starting point' : 'Destination'}
          disabled={disabled}
          style={{
            flex: 1, border: 'none', background: 'transparent', outline: 'none',
            fontSize: 15, fontWeight: 500, color: tok.text,
            fontFamily: 'Roboto, sans-serif',
          }}
        />
        {loading && (
          <span style={{ fontSize: 11, color: tok.muted }}>...</span>
        )}
        {value && !loading && (
          <button
            onMouseDown={handleClear}
            aria-label="Clear"
            style={{
              border: 'none', background: 'transparent', padding: 0,
              cursor: 'pointer', color: tok.muted, display: 'flex',
            }}
          >
            <WXIcon name="close" size={16} />
          </button>
        )}
      </div>

      {isOpen && suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
          zIndex: 2000, background: tok.panel, borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          overflow: 'hidden',
        }}>
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => handleSelect(s)}
              style={{
                padding: '10px 16px',
                borderBottom: i < suggestions.length - 1 ? `1px solid ${tok.divider}` : 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.background = tok.inputBg}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ fontSize: 14, fontWeight: 500, color: tok.text }}>
                {s.label.split(',')[0]}
              </div>
              <div style={{ fontSize: 12, color: tok.muted, marginTop: 1 }}>
                {s.label.split(',').slice(1, 3).join(',').trim()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
