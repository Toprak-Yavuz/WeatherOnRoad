import { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { PageContainer, PageTitle, Card } from '../components/content.jsx';
import WXIcon from '../icons/WXIcon.jsx';

function Labelled({ label, children }) {
  const { tok } = useTheme();
  return (
    <label style={{ display: 'block' }}>
      <span style={{ display: 'block', fontSize: 13, fontWeight: 600, color: tok.muted, marginBottom: 6 }}>
        {label}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const { tok } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 12,
    border: `1px solid ${tok.divider}`,
    background: tok.inputBg,
    color: tok.text,
    fontSize: 15,
    fontFamily: 'Roboto, sans-serif',
    outline: 'none',
  };

  function update(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // No backend — acknowledge locally so the form is usable in a static deploy.
    setSent(true);
  }

  return (
    <PageContainer maxWidth={640}>
      <PageTitle sub="Questions, feedback or a bug to report? Drop us a line and we'll get back to you.">
        Contact
      </PageTitle>

      {sent ? (
        <Card style={{ textAlign: 'center', padding: 36 }}>
          <div
            style={{
              width: 56, height: 56, borderRadius: 99, margin: '0 auto 16px',
              display: 'grid', placeItems: 'center',
              background: tok.inputBg, color: tok.primary,
            }}
          >
            <WXIcon name="near_me" size={26} color={tok.primary} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: tok.text, margin: 0 }}>Thanks, {form.name.split(' ')[0]}!</h2>
          <p style={{ fontSize: 15, color: tok.muted, margin: '10px 0 22px', lineHeight: 1.5 }}>
            Your message has been received. We'll reply to {form.email} soon.
          </p>
          <button
            onClick={() => { setForm({ name: '', email: '', message: '' }); setSent(false); }}
            style={{
              padding: '11px 20px', borderRadius: 10, border: `1px solid ${tok.outline}`,
              background: 'transparent', color: tok.text, fontSize: 14, fontWeight: 600,
              fontFamily: 'Roboto, sans-serif', cursor: 'pointer',
            }}
          >
            Send another message
          </button>
        </Card>
      ) : (
        <Card>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Labelled label="Name">
              <input style={inputStyle} value={form.name} onChange={update('name')} placeholder="Your name" required />
            </Labelled>
            <Labelled label="Email">
              <input type="email" style={inputStyle} value={form.email} onChange={update('email')} placeholder="you@example.com" required />
            </Labelled>
            <Labelled label="Message">
              <textarea
                style={{ ...inputStyle, minHeight: 130, resize: 'vertical' }}
                value={form.message}
                onChange={update('message')}
                placeholder="How can we help?"
                required
              />
            </Labelled>
            <button
              type="submit"
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 22px', borderRadius: 12, border: 'none',
                background: tok.primary, color: tok.bg === '#ffffff' ? '#ffffff' : '#131316',
                fontSize: 15, fontWeight: 600, fontFamily: 'Roboto, sans-serif', cursor: 'pointer',
              }}
            >
              <WXIcon name="near_me" size={18} color={tok.bg === '#ffffff' ? '#ffffff' : '#131316'} />
              Send message
            </button>
          </form>
        </Card>
      )}

      <div style={{ display: 'flex', gap: 24, marginTop: 22, flexWrap: 'wrap', color: tok.muted, fontSize: 14 }}>
        <span>📧 hello@weatheronroad.app</span>
        <span>🐙 github.com/weatheronroad</span>
      </div>
    </PageContainer>
  );
}
