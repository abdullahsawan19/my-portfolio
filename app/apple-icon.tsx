import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          borderRadius: 38,
          background: '#18211d',
          color: '#f0efe7',
          fontFamily: 'Arial, sans-serif',
          fontSize: 82,
          fontWeight: 700,
          letterSpacing: '-8px',
        }}
      >
        <div style={{ display: 'flex' }}>AS</div>
        <div style={{ position: 'absolute', top: 31, right: 31, width: 12, height: 12, borderRadius: 99, background: '#b8f06a' }} />
      </div>
    ),
    size,
  )
}
