import { ImageResponse } from 'next/og'

export const alt = 'Abdullah Sawan — React.js and Next.js Frontend Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '70px 82px',
          position: 'relative',
          overflow: 'hidden',
          background: '#18211d',
          color: '#f0efe7',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, display: 'flex', backgroundImage: 'linear-gradient(#b8f06a12 1px, transparent 1px), linear-gradient(90deg, #b8f06a12 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ display: 'flex', position: 'absolute', width: 580, height: 580, right: -120, top: 24, border: '1px solid #b8f06a55', borderRadius: '50%' }} />
        <div style={{ display: 'flex', position: 'absolute', width: 430, height: 430, right: -45, top: 99, border: '1px dashed #b8f06a55', borderRadius: '50%' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, fontWeight: 700, position: 'relative' }}>
          <div style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, background: '#b8f06a', color: '#18211d', fontSize: 21 }}>AS</div>
          ABDULLAH SAWAN
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18, position: 'relative', maxWidth: 900 }}>
          <div style={{ display: 'flex', fontSize: 19, letterSpacing: 5, color: '#b8f06a' }}>FRONTEND DEVELOPER · CAIRO, EGYPT</div>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.08, fontWeight: 700, letterSpacing: -3 }}>React.js &amp; Next.js</div>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.08, fontWeight: 700, letterSpacing: -3 }}>Frontend Developer</div>
          <div style={{ display: 'flex', fontSize: 25, color: '#b8bdb2' }}>Frontend craft. Full-stack thinking.</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, letterSpacing: 2, color: '#b8bdb2', position: 'relative' }}>
          <span>SELECTED BUILDS · 2026</span>
          <span>abdullahsawan19</span>
        </div>
      </div>
    ),
    size,
  )
}
