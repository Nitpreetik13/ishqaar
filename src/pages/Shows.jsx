import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

const packages = [
  {
    name: 'Intimate',
    desc: 'Perfect for private gatherings, corporate events, and small celebrations.',
    duration: '45 min – 1 hr',
    size: 'Up to 100 guests',
    highlights: ['Acoustic setup', 'Vocalist + 2 musicians', 'Curated setlist', 'Sound equipment included'],
    accent: 'rgba(139,26,26,0.15)',
  },
  {
    name: 'The Full Experience',
    desc: 'The complete Ishqaar live show — full band, full sound, full soul.',
    duration: '90 min – 2 hrs',
    size: 'Upto 500 guests',
    highlights: ['Full band (5 musicians)', 'Custom setlist per event', 'Light & sound coordination', 'Pre-event rehearsal', 'MC Introduction'],
    accent: 'rgba(139,26,26,0.35)',
    featured: true,
  },
  {
    name: 'Wedding Premiere',
    desc: 'A curated musical journey designed to be the soul of your wedding day.',
    duration: '2–3 hrs',
    size: 'Grand scale',
    highlights: ['Multi-set performance', 'Mehendi · Sangeet · Reception', 'Custom song arrangements', 'Bride & groom dedication set', 'Fully decorated stage presence'],
    accent: 'rgba(201,169,110,0.15)',
  },
]

const testimonials = [
  { quote: 'They made our sangeet night feel like something from another world. Every guest was moved.', from: 'Priya & Rahul — Mumbai Wedding' },
  { quote: 'Ishqaar performed at our corporate gala and it was the highlight of the entire evening.', from: 'Rohan Mehta — Event Director' },
  { quote: 'The music was alive. You could feel it in the room. Everyone was in tears and dancing at the same time.', from: 'Arjun & Diya — Jaipur' },
]

export default function Shows() {
  return (
    <PageTransition>
      {/* HEADER */}
      <div style={{ padding: '10rem 2rem 6rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 30% 60%, rgba(139,26,26,0.15) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <motion.div className="section-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ marginBottom: '1.5rem' }}>Live Experience</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(52px, 7vw, 100px)', color: 'var(--off-white)', lineHeight: 0.95, marginBottom: '2rem' }}>
            Live & <em style={{ color: 'var(--crimson-bright)' }}>present</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ color: 'var(--muted)', fontSize: 20, fontStyle: 'italic', maxWidth: 560, lineHeight: 1.7 }}>
            Ishqaar doesn't just perform at events — we become the memory people take home. Every show is designed as an experience.
          </motion.p>
        </div>
      </div>

      {/* PACKAGES */}
      <section style={{ padding: '8rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
          <div className="section-label" style={{ marginBottom: '1.5rem' }}>Packages</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(36px, 4vw, 60px)', color: 'var(--off-white)' }}>
            Choose your<br /><em style={{ color: 'var(--crimson-bright)' }}>experience</em>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {packages.map(({ name, desc, duration, size, highlights, accent, featured }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              style={{
                background: accent, border: `1px solid ${featured ? 'var(--crimson)' : 'var(--border)'}`,
                padding: '2.5rem', position: 'relative', overflow: 'hidden',
              }}
            >
              {featured && (
                <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--crimson)', padding: '6px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'white' }}>
                  Most Popular
                </div>
              )}
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 32, color: 'var(--off-white)', marginBottom: '0.75rem' }}>{name}</h3>
              <p style={{ fontSize: 16, color: 'var(--muted)', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '1.5rem' }}>{desc}</p>
              <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: 4 }}>Duration</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--off-white)' }}>{duration}</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: 4 }}>Scale</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--off-white)' }}>{size}</div>
                </div>
              </div>
              <div className="divider" style={{ marginBottom: '1.5rem' }} />
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {highlights.map((h, j) => (
                  <li key={j} style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(245,240,232,0.7)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span style={{ color: 'var(--crimson-bright)', marginTop: 4, fontSize: 10 }}>◆</span>{h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '6rem 2rem', background: 'var(--deep)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="section-label" style={{ marginBottom: '4rem' }}>What People Say</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {testimonials.map(({ quote, from }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ padding: '2rem', borderTop: '1px solid var(--border)' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 60, color: 'var(--crimson)', lineHeight: 1, marginBottom: '1rem', opacity: 0.4 }}>"</div>
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 20, color: 'var(--off-white)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{quote}</p>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase' }}>— {from}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(32px, 4vw, 60px)', color: 'var(--off-white)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Ready to create<br /><em style={{ color: 'var(--gold)' }}>a memory?</em>
          </h2>
          <p style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: 18, marginBottom: '3rem' }}>Contact us to discuss availability, custom setlists, and pricing.</p>
          <Link to="/contact">
            <motion.button whileHover={{ scale: 1.03, background: 'var(--crimson-bright)' }} whileTap={{ scale: 0.97 }}
              style={{ padding: '16px 48px', background: 'var(--crimson)', color: 'var(--off-white)', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.25em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background 0.3s' }}>
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>
      </section>

      <style>{`@media (max-width: 768px) { section > div > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; } }</style>`}</style>
    </PageTransition>
  )
}
