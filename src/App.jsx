import { useState } from 'react'

export default function App() {
  const [verified, setVerified] = useState(false)

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A0F',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(#1a1a2a 1px, transparent 1px), linear-gradient(90deg, #1a1a2a 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: 0.3,
        pointerEvents: 'none',
      }} />

      {/* Glow orb */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 600, padding: '0 24px' }}>
        {/* Status badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 14px',
          background: 'rgba(0,255,136,0.08)',
          border: '1px solid rgba(0,255,136,0.2)',
          borderRadius: 4,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          fontWeight: 600,
          color: '#00FF88',
          textTransform: 'uppercase',
          letterSpacing: 2,
          marginBottom: 32,
        }}>
          <div style={{
            width: 6, height: 6,
            background: '#00FF88',
            borderRadius: '50%',
            boxShadow: '0 0 6px rgba(0,255,136,0.6)',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          zero knowledge proof
        </div>

        <h1 style={{
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: 700,
          lineHeight: 1.15,
          color: '#E0E0E0',
          margin: '0 0 16px 0',
          letterSpacing: '-0.02em',
        }}>
          Verify Your Workplace Using{' '}
          <span style={{
            color: '#00FF88',
            textShadow: '0 0 30px rgba(0,255,136,0.35)',
          }}>
            Zero Knowledge Proofs
          </span>
        </h1>

        <p style={{
          fontSize: 15,
          color: '#888899',
          margin: '0 0 40px 0',
          lineHeight: 1.6,
        }}>
          Prove your employment without revealing sensitive details. Powered by Reclaim Protocol.
        </p>

        {/* Verify button */}
        <button
          onClick={() => alert('Reclaim not integrated yet — run /reclaim-zkp to add it!')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 36px',
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "'JetBrains Mono', monospace",
            color: '#0A0A0F',
            background: '#00FF88',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: 1,
            boxShadow: '0 0 20px rgba(0,255,136,0.25), 0 0 60px rgba(0,255,136,0.06)',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.target.style.background = '#33ffaa'
            e.target.style.transform = 'translateY(-1px)'
            e.target.style.boxShadow = '0 0 30px rgba(0,255,136,0.35), 0 0 80px rgba(0,255,136,0.15)'
          }}
          onMouseLeave={e => {
            e.target.style.background = '#00FF88'
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 0 20px rgba(0,255,136,0.25), 0 0 60px rgba(0,255,136,0.06)'
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Verify
        </button>
      </div>

      {/* Footer */}
      <footer style={{
        position: 'absolute',
        bottom: 0,
        width: '100%',
        textAlign: 'center',
        padding: '16px 24px',
        fontSize: 11,
        fontFamily: "'JetBrains Mono', monospace",
        color: '#555566',
        borderTop: '1px solid #2A2A3A',
      }}>
        powered by reclaim protocol · zero-knowledge proofs
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>
    </div>
  )
}
