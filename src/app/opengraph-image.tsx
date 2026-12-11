import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: 1200,
          height: 630,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          padding: 80,
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative elements */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -150,
            left: -150,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
          }}
        />

        {/* Main content */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, zIndex: 1, textAlign: 'center' }}>
          {/* KLIX Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="64" height="64" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#06b6d4" opacity="0.15"/>
              <path d="M8 16L14 22L24 10" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="11" stroke="#06b6d4" strokeWidth="2" opacity="0.3"/>
            </svg>
            <span style={{
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: '-1px',
              background: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 50%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}>
              KLIX
            </span>
          </div>

          {/* Tagline */}
          <p style={{
            fontSize: 28,
            fontWeight: 500,
            color: '#94a3b8',
            maxWidth: 800,
            lineHeight: 1.4,
            margin: 0,
          }}>
            KLIX Cloud — High-Performance European VPS
          </p>

          {/* Payment methods */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginTop: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 24px',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
              borderRadius: 50,
              fontSize: 18,
              fontWeight: 600,
              color: '#06b6d4',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <path d="M2 10h20M2 14h20M6 5v-3M18 5v-3"/>
              </svg>
              Pay in EGP via InstaPay &amp; Vodafone Cash
            </span>
          </div>

          {/* Bottom badge */}
          <div style={{
            marginTop: 40,
            padding: '16px 32px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 16,
            color: '#94a3b8',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#22c55e' }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>Powered by OVHcloud European Infrastructure</span>
          </div>
        </div>
      </div>
    ),
    {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    }
  );
}