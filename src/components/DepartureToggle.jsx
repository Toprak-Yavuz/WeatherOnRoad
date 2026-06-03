import WXIcon from '../icons/WXIcon.jsx';

export default function DepartureToggle({ mode, departureTime, tok, onModeChange, onTimeChange }) {
  const nowActive = mode === 'now';

  function handleScheduledChange(e) {
    const ms = new Date(e.target.value).getTime();
    if (!isNaN(ms)) onTimeChange(ms);
  }

  // Format epoch ms to datetime-local string (YYYY-MM-DDTHH:mm)
  function toDatetimeLocal(ms) {
    const d = new Date(ms);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const btnBase = {
    flex: 1, padding: '10px 12px', borderRadius: 10,
    fontSize: 14, fontWeight: 500, fontFamily: 'Roboto, sans-serif',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 2 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => onModeChange('now')}
          style={{
            ...btnBase,
            background: nowActive ? tok.primary : 'transparent',
            color: nowActive ? '#ffffff' : tok.text,
            border: nowActive ? 'none' : `1px solid ${tok.outline}`,
          }}
        >
          Depart now
        </button>
        <button
          onClick={() => onModeChange('scheduled')}
          style={{
            ...btnBase,
            background: !nowActive ? tok.primary : 'transparent',
            color: !nowActive ? '#ffffff' : tok.text,
            border: !nowActive ? 'none' : `1px solid ${tok.outline}`,
          }}
        >
          <WXIcon name="schedule" size={16} />
          Leave at…
        </button>
      </div>

      {!nowActive && (
        <input
          type="datetime-local"
          value={toDatetimeLocal(departureTime)}
          onChange={handleScheduledChange}
          style={{
            padding: '10px 14px', borderRadius: 10,
            border: `1px solid ${tok.outline}`,
            background: tok.inputBg, color: tok.text,
            fontSize: 14, fontFamily: 'Roboto, sans-serif',
            outline: 'none', width: '100%',
            colorScheme: tok.bg === '#131316' ? 'dark' : 'light',
          }}
        />
      )}
    </div>
  );
}
