import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Youtube, Music2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--deep)',
      borderTop: '1px solid var(--border)',
      padding: '4rem 2rem 2rem',
      marginTop: 0,
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: 32, color: 'var(--off-white)', letterSpacing: '-0.02em',
              }}>ishqaar</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.3em', color: 'var(--crimson-bright)', textTransform: 'uppercase' }}>the band</div>
            </div>
            <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.7, fontStyle: 'italic' }}>
              Sufi · Indie · Bollywood · Fusion<br />
              #MusicOutOfLove
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="section-label" style={{ marginBottom: '1.5rem' }}>Navigate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[['/', 'Home'], ['/story', 'Our Story'], ['/music', 'Music'], ['/gallery', 'Gallery'], ['/shows', 'Live Shows'], ['/contact', 'Contact']].map(([to, label]) => (
                <Link key={to} to={to} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--crimson-bright)'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                >{label}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="section-label" style={{ marginBottom: '1.5rem' }}>Connect</div>
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>Bookings & Collaborations</p>
              <a href="tel:+917976561448" style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: 14 }}>+91 79765 61448</a>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { href: 'https://instagram.com/ishqaar.music', Icon: Instagram },
                { href: '#', Icon: Youtube },
                { href: '#', Icon: Music2 },
              ].map(({ href, Icon }, i) => (
                <motion.a key={i} href={href} target="_blank" whileHover={{ y: -3, color: 'var(--crimson-bright)' }} style={{ color: 'var(--muted)', transition: 'color 0.3s' }}>
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider" />
        <div style={{ paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
            © 2025 ISHQAAR THE BAND. ALL RIGHTS RESERVED.
          </p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
            #MUSICOUTOFLOVE
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
