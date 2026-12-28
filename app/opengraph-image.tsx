import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const alt = 'Ifeoluwa Dorcas Oluwafemi, backend and AI engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  const card = { border: '5px solid #111', borderRadius: 24, boxShadow: '12px 12px 0 #111', display: 'flex' } as const;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f2ee',
        backgroundImage: 'radial-gradient(#d6d3cc 2px, transparent 2px)', backgroundSize: '28px 28px', fontFamily: 'sans-serif' }}>
        <div style={{ ...card, flexDirection: 'column', background: '#fff', padding: '56px 64px', width: 1000 }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#2f6bff', marginBottom: 18 }}>Backend and AI engineer · 7 years</div>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: '#111' }}>Ifeoluwa Dorcas Oluwafemi</div>
          <div style={{ display: 'flex', fontSize: 32, color: '#444', marginTop: 26 }}>Payments, online stores and AI features</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
            {[['TypeScript', '#ffd23f'], ['PHP', '#c9dcff'], ['Python', '#c4ecd2'], ['Java', '#ddd3fb']].map(([t, c]) => (
              <div key={t} style={{ display: 'flex', fontSize: 26, fontWeight: 700, background: c, border: '3px solid #111', borderRadius: 999, padding: '8px 22px' }}>{t}</div>
            ))}
            <div style={{ display: 'flex', fontSize: 26, color: '#444', marginLeft: 'auto', alignItems: 'center' }}>ifeoluwadorcas.com</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
