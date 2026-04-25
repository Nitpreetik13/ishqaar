import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'

const members = [
  { name: 'The Vocalist', role: 'Lead Voice · Sufi Devotee', description: 'Carrying the weight of longing in every breath — his voice is the soul of Ishqaar.', initial: 'V' },
  { name: 'The Keys', role: 'Keyboards · Arranger', description: 'Weaving the sonic tapestry that bridges Sufi tradition with modern indie sensibility.', initial: 'K' },
  { name: 'The Sitar', role: 'Sitar · Strings', description: 'The ancient conversation of strings — where Hindustani classical meets contemporary sound.', initial: 'S' },
  { name: 'The Drums', role: 'Percussion · Rhythm', description: 'The heartbeat. The pulse that keeps the journey from drifting into silence.', initial: 'D' },
  { name: 'The Tabla', role: 'Tabla · Folk Percussion', description: 'Rooted in classical tradition, speaking the language of rhythm that moves bodies and stirs souls.', initial: 'T' },
]

export default function Story() {
  return (
    <PageTransition>
      {/* HERO */}
      <div style={{ position: 'relative', minHeight: '60vh', display: 'flex', alignItems: 'flex-end', padding: '0 2rem 6rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 20% 50%, rgba(139,26,26,0.15) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, var(--black) 0%, transparent 100%)' }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1100, width: '100%', margin: '0 auto', paddingTop: 80 }}>
          <motion.div className="section-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ marginBottom: '2rem' }}>
            The Story
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(52px, 8vw, 120px)', lineHeight: 0.95, color: 'var(--off-white)' }}>
            The<br /><em style={{ color: 'var(--crimson-bright)' }}>Origin</em>
          </motion.h1>
        </div>
      </div>

      {/* STORY TEXT */}
      <section style={{ padding: '4rem 2rem 8rem', background: 'var(--deep)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {[
            {
              heading: 'How It Began',
              body: 'Ishqaar didn\'t begin in a studio. It began in a room, with a few musicians who had one thing in common — an ache. An ache for music that meant something. For songs that weren\'t just streamed, but felt.'
            },
            {
              heading: 'The Name',
              body: '"इश्कार" — a declaration. A confession. It is the act of expressing love so completely that words alone fail. The band chose this name because their music is not about craft — it is about confession. Every riff, every breath, every note is a declaration of something deeply felt.'
            },
            {
              heading: 'The Sound',
              body: 'The Ishqaar sound lives at the crossroads. Sufi devotion in the lyrics. Indie freedom in the arrangement. Bollywood warmth in the melody. Classical discipline in the rhythm. It\'s a sound that doesn\'t belong to any single genre — it belongs to the feeling it creates.'
            },
            {
              heading: 'The Philosophy',
              body: '#MusicOutOfLove is not a hashtag. It is their manifesto. Every original composition, every live performance, every studio session is driven by one question: does this come from love? If it doesn\'t — it doesn\'t make the cut.'
            },
          ].map(({ heading, body }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }}
              style={{ marginBottom: '4rem', paddingLeft: '2rem', borderLeft: '2px solid var(--crimson)', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
              <div className="section-label" style={{ marginBottom: '1rem' }}>{heading}</div>
              <p style={{ fontSize: 20, lineHeight: 1.85, color: 'rgba(245,240,232,0.8)', fontStyle: 'italic' }}>{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BAND MEMBERS */}
      <section style={{ padding: '8rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: '5rem' }}>
          <div className="section-label" style={{ marginBottom: '1.5rem' }}>The Collective</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(36px, 4vw, 64px)', color: 'var(--off-white)', lineHeight: 1 }}>
            Meet the<br /><em style={{ color: 'var(--crimson-bright)' }}>musicians</em>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {members.map(({ name, role, description, initial }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -6, borderColor: 'rgba(139,26,26,0.5)' }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '2.5rem', transition: 'all 0.4s', cursor: 'default' }}
            >
              {/* Avatar */}
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(139,26,26,0.2)', border: '1px solid var(--crimson)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 24, color: 'var(--crimson-bright)' }}>{initial}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--off-white)', marginBottom: '0.4rem' }}>{name}</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: '1rem' }}>{role}</div>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--muted)', fontStyle: 'italic' }}>{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <style>{`@media (max-width: 768px) { }</style>`}</style>
    </PageTransition>
  )
}
