import { useState } from 'react'
import { motion } from 'framer-motion'
import { Youtube, Music as MusicIcon, ExternalLink } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const tracks = [
  { title: 'Tere Bin', subtitle: 'Sufi Soul', platform: 'spotify', embedId: '', youtubeId: 'dQw4w9WgXcQ', desc: 'A devotional ode to longing. Tabla, sitar, and voice weaving in and out like smoke.' },
  { title: 'Ishq Di Gal', subtitle: 'Indie Folk', platform: 'spotify', embedId: '', youtubeId: 'dQw4w9WgXcQ', desc: 'Simple poetry, complex feeling. A conversation between the heart and silence.' },
  { title: 'Rang De', subtitle: 'Bollywood Fusion', platform: 'spotify', embedId: '', youtubeId: 'dQw4w9WgXcQ', desc: 'Colour and rhythm collide — the most danceable thing we\'ve ever made.' },
  { title: 'Dooriyan', subtitle: 'Acoustic', platform: 'youtube', embedId: '', youtubeId: 'dQw4w9WgXcQ', desc: 'Distance. The space between two people who cannot stop thinking of each other.' },
]

export default function Music() {
  const [activeTrack, setActiveTrack] = useState(0)

  return (
    <PageTransition>
      {/* HEADER */}
      <div style={{ padding: '10rem 2rem 6rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 60% at 80% 50%, rgba(139,26,26,0.12) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <motion.div className="section-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ marginBottom: '1.5rem' }}>Music</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(52px, 7vw, 100px)', color: 'var(--off-white)', lineHeight: 0.95 }}>
            Songs of<br /><em style={{ color: 'var(--crimson-bright)' }}>the soul</em>
          </motion.h1>
        </div>
      </div>

      {/* STREAMING LINKS */}
      <div style={{ padding: '2rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Listen on</span>
          {[
            { label: 'Spotify', color: '#1DB954', href: 'https://open.spotify.com' },
            { label: 'YouTube Music', color: '#FF0000', href: 'https://music.youtube.com' },
            { label: 'Apple Music', color: '#FA57C1', href: 'https://music.apple.com' },
          ].map(({ label, color, href }) => (
            <motion.a key={label} href={href} target="_blank" whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--off-white)', padding: '8px 16px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
              {label} <ExternalLink size={12} style={{ marginLeft: 4, opacity: 0.6 }} />
            </motion.a>
          ))}
        </div>
      </div>

      {/* TRACKS */}
      <section style={{ padding: '6rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>
          
          {/* Track List */}
          <div>
            <div className="section-label" style={{ marginBottom: '2rem' }}>Tracks</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {tracks.map((track, i) => (
                <motion.div key={i}
                  onClick={() => setActiveTrack(i)}
                  whileHover={{ x: 6 }}
                  style={{
                    padding: '1.5rem',
                    background: activeTrack === i ? 'var(--surface)' : 'transparent',
                    borderLeft: `2px solid ${activeTrack === i ? 'var(--crimson-bright)' : 'transparent'}`,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: activeTrack === i ? 'var(--crimson-bright)' : 'var(--muted)' }}>0{i + 1}</span>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: activeTrack === i ? 'var(--off-white)' : 'rgba(245,240,232,0.6)' }}>{track.title}</h3>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: activeTrack === i ? 'var(--crimson-bright)' : 'var(--muted)' }}>{track.subtitle}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Active Track Player */}
          <motion.div key={activeTrack} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '2.5rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 42, color: 'var(--off-white)', lineHeight: 1 }}>{tracks[activeTrack].title}</h2>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--crimson-bright)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{tracks[activeTrack].subtitle}</span>
              </div>
              <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--muted)', fontStyle: 'italic', marginBottom: '2rem' }}>{tracks[activeTrack].desc}</p>

              {/* YouTube Embed */}
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', background: 'var(--deep)', marginBottom: '1rem' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${tracks[activeTrack].youtubeId}`}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                  title={tracks[activeTrack].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Youtube size={14} color="var(--muted)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>WATCH ON YOUTUBE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SPOTIFY EMBED SECTION */}
      <section style={{ padding: '4rem 2rem 8rem', background: 'var(--deep)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="section-label" style={{ marginBottom: '2rem' }}>Stream on Spotify</div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '2rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, color: 'var(--off-white)', marginBottom: '0.5rem' }}>Find us on Spotify</h3>
              <p style={{ color: 'var(--muted)', fontSize: 16, fontStyle: 'italic', marginBottom: '1.5rem' }}>Follow Ishqaar to stay updated with every new release.</p>
              <a href="https://open.spotify.com" target="_blank">
                <motion.button whileHover={{ scale: 1.03 }} style={{ padding: '12px 28px', background: '#1DB954', color: 'white', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MusicIcon size={14} /> Open Spotify
                </motion.button>
              </a>
            </div>
            <div style={{ width: 300, height: 80, background: 'rgba(29,185,84,0.08)', border: '1px solid rgba(29,185,84,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(29,185,84,0.6)', letterSpacing: '0.2em' }}>SPOTIFY PLAYER EMBED</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 768px) { section > div[style*="grid-template-columns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; } }</style>`}</style>
    </PageTransition>
  )
}
