import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

const heroRings = [
  { size: 220, left: '7%', top: '14%', delay: 0.1, duration: 14 },
  { size: 340, left: '18%', top: '44%', delay: 0.5, duration: 16 },
  { size: 280, left: '42%', top: '10%', delay: 0.3, duration: 13 },
  { size: 420, left: '58%', top: '36%', delay: 0.7, duration: 18 },
  { size: 240, left: '79%', top: '17%', delay: 0.2, duration: 15 },
]

const heroStrings = [
  { width: '54%', top: '26%', rotate: -10, delay: 0.2 },
  { width: '46%', top: '38%', rotate: -6, delay: 0.4 },
  { width: '50%', top: '50%', rotate: -2, delay: 0.6 },
  { width: '40%', top: '62%', rotate: 4, delay: 0.8 },
]

const waveformBars = [18, 28, 22, 36, 26, 42, 24, 34, 20, 30, 25, 38, 21, 33, 27, 40, 24, 31, 22, 35]
const beatPulse = [0, -3, 0, 2, 0]

function AnimatedText({ text, el: El = 'span', delay = 0, style = {} }) {
  return (
    <El style={{ display: 'block', overflow: 'hidden', ...style }}>
      <motion.span
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: 'block' }}
      >
        {text}
      </motion.span>
    </El>
  )
}

function HeroWave({ reduceMotion = false }) {
  return (
    <div
      aria-hidden="true"
      style={{
        marginBottom: '2.4rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.9rem',
      }}
    >
      <div
        style={{
          width: 'min(520px, 90%)',
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(245,240,232,0.9), transparent)',
        }}
      />
      <div style={{ display: 'flex', alignItems: 'end', gap: 5, height: 56 }}>
        {waveformBars.map((bar, i) => (
          <motion.span
            key={i}
            animate={
              reduceMotion
                ? { opacity: 0.6 }
                : { scaleY: [0.35, 1, 0.45, 0.9, 0.4], opacity: [0.5, 1, 0.7, 0.9, 0.6] }
            }
            transition={{
              duration: 1.2 + (i % 5) * 0.18,
              delay: i * 0.05,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              width: 4,
              height: bar,
              borderRadius: 999,
              transformOrigin: '50% 100%',
              background: i % 3 === 0 ? 'var(--off-white)' : 'rgba(8, 8, 8, 0.92)',
              border: '1px solid rgba(245,240,232,0.35)',
              boxShadow: '0 0 12px rgba(255,255,255,0.18)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduceMotion ? 1 : 0])

  return (
    <PageTransition>
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          isolation: 'isolate',
          background:
            'radial-gradient(120% 70% at 50% 8%, rgba(232, 201, 138, 0.08) 0%, rgba(10,8,8,0) 60%), var(--black)',
        }}
      >
        <motion.div style={{ position: 'absolute', inset: 0, y: heroY }} aria-hidden="true">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 24% 32%, rgba(201,169,110,0.2), transparent 30%), radial-gradient(circle at 74% 18%, rgba(192,57,43,0.18), transparent 36%), radial-gradient(circle at 58% 76%, rgba(139,26,26,0.25), transparent 40%)',
              filter: 'blur(2px)',
            }}
          />

          {heroRings.map((ring, i) => (
            <motion.div
              key={i}
              animate={
                reduceMotion
                  ? { opacity: 0.2 }
                  : { scale: [0.94, 1.04, 0.98], opacity: [0.08, 0.28, 0.1], rotate: [0, 4, 0] }
              }
              transition={{
                duration: ring.duration,
                delay: ring.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                width: ring.size,
                height: ring.size,
                left: ring.left,
                top: ring.top,
                borderRadius: '50%',
                border: '1px solid rgba(201,169,110,0.22)',
                boxShadow: '0 0 90px rgba(192,57,43,0.1) inset',
                mixBlendMode: 'screen',
              }}
            />
          ))}

          {heroStrings.map((line, i) => (
            <motion.div
              key={i}
              animate={reduceMotion ? undefined : { opacity: [0.22, 0.5, 0.22], x: [0, i % 2 === 0 ? 8 : -8, 0] }}
              transition={{ duration: 8 + i * 1.2, delay: line.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                width: line.width,
                height: 1,
                top: line.top,
                right: '-6%',
                transform: `rotate(${line.rotate}deg)`,
                transformOrigin: 'right center',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.45) 26%, rgba(245,240,232,0.08) 70%, transparent 100%)',
              }}
            />
          ))}

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(10,8,8,0) 48%, var(--black) 100%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{
            opacity: heroOpacity,
            position: 'relative',
            zIndex: 2,
            maxWidth: 1100,
            width: '100%',
            margin: '0 auto',
            padding: '0 2rem',
            paddingTop: '80px',
          }}
        >
          <motion.div
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, y: reduceMotion ? 0 : beatPulse }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              x: { duration: 0.8, delay: 0.3 },
              y: { duration: 1.6, delay: 1.15, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ marginBottom: '2rem' }}
          >
            Music Out Of Love
          </motion.div>

          <motion.h1
            animate={reduceMotion ? undefined : { y: beatPulse }}
            transition={{ duration: 1.6, delay: 1.25, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: '2rem',
              fontSize: 'clamp(72px, 12vw, 160px)',
              color: 'var(--off-white)',
            }}
          >
            <AnimatedText
              text="इश्कार"
              delay={0.4}
              style={{
                fontFamily: 'var(--font-devanagari)',
                fontStyle: 'normal',
                color: 'var(--crimson-bright)',
                fontSize: '0.55em',
                letterSpacing: '0.02em',
              }}
            />
            <AnimatedText text="ishqaar" delay={0.55} />
          </motion.h1>

          <motion.div
            animate={reduceMotion ? undefined : { y: beatPulse }}
            transition={{ duration: 1.6, delay: 1.35, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={6}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(18px, 2vw, 22px)',
                color: 'var(--muted)',
                maxWidth: 520,
                lineHeight: 1.8,
                fontStyle: 'italic',
                marginBottom: '3rem',
              }}
            >
              Where Sufi devotion meets Indie soul. A collective of musicians making music not for the charts but for the heart.
            </motion.p>
          </motion.div>

          <HeroWave reduceMotion={reduceMotion} />

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={8} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/music"
                className="home-cta home-cta-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '14px 36px',
                  background: 'var(--crimson)',
                  color: 'var(--off-white)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  transition: 'background 0.3s',
                }}
              >
                Hear Our Music
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="home-cta home-cta-secondary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '14px 36px',
                  background: 'rgba(12, 10, 10, 0.3)',
                  color: 'var(--off-white)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(245,240,232,0.3)',
                  transition: 'background 0.3s, border-color 0.3s',
                }}
              >
                Book Us
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.3em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--crimson-bright), transparent)' }}
          />
        </motion.div>
      </section>

      <div style={{ background: 'var(--crimson)', padding: '1.2rem 0', overflow: 'hidden' }}>
        <motion.div
          animate={reduceMotion ? undefined : { x: [0, -1200] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: '4rem', whiteSpace: 'nowrap', width: 'max-content' }}
        >
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,240,232,0.9)' }}
            >
              Sufi · Indie · Bollywood · Fusion · #MusicOutOfLove ·&nbsp;
            </span>
          ))}
        </motion.div>
      </div>

      <section style={{ padding: '8rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <div className="home-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <div className="section-label" style={{ marginBottom: '2rem' }}>
              The Philosophy
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: 'clamp(36px, 4vw, 56px)',
                lineHeight: 1.1,
                marginBottom: '2rem',
                color: 'var(--off-white)',
              }}
            >
              Music born
              <br />
              from
              <br />
              <em style={{ color: 'var(--crimson-bright)' }}>pure love</em>
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: 18, marginBottom: '2rem', fontStyle: 'italic' }}>
              Ishqaar is not just a band, it&apos;s a feeling. Rooted in the poetry of longing, the rawness of Sufi mysticism, and
              the colors of Indie expression.
            </p>
            <Link to="/story">
              <motion.span
                whileHover={{ x: 6 }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--crimson-bright)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                Read Our Story <span>→</span>
              </motion.span>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 }}>
            <div style={{ position: 'relative', padding: '3rem', background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div style={{ position: 'absolute', top: -1, left: '2rem', width: '60px', height: 2, background: 'var(--crimson-bright)' }} />
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 28,
                  lineHeight: 1.6,
                  color: 'var(--gold)',
                  marginBottom: '1.5rem',
                }}
              >
                "इश्क़ार - a declaration of love, a surrender to music."
              </p>
              <div style={{ display: 'flex', gap: '2rem' }}>
                {['Sufi', 'Indie', 'Fusion', 'Live'].map((genre) => (
                  <span
                    key={genre}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--muted)',
                    }}
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '6rem 2rem', background: 'var(--deep)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '1rem' }}>
                Latest Releases
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(32px, 4vw, 52px)', color: 'var(--off-white)' }}>
                Recently Played
              </h2>
            </div>
            <Link to="/music">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--crimson-bright)' }}>
                All Music →
              </span>
            </Link>
          </div>

          <div className="home-music-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
            {[
              { title: 'Tere Bin', genre: 'Sufi · Soul', num: '01' },
              { title: 'Ishq Di Gal', genre: 'Indie · Folk', num: '02' },
              { title: 'Rang De', genre: 'Bollywood · Fusion', num: '03' },
            ].map(({ title, genre, num }, i) => (
              <Link key={title} to="/music" aria-label={`Open music page for ${title}`}>
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  whileHover={{ background: 'var(--surface2)' }}
                  style={{
                    background: 'var(--surface)',
                    padding: '2.5rem 2rem',
                    transition: 'background 0.3s',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    minHeight: '100%',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--crimson)', marginBottom: '1.5rem' }}>{num}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, color: 'var(--off-white)', marginBottom: '0.5rem' }}>
                    {title}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {genre}
                  </p>
                  <div
                    style={{
                      position: 'absolute',
                      right: '1.5rem',
                      bottom: '1.5rem',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'var(--crimson)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    aria-hidden="true"
                  >
                    <span style={{ color: 'white', fontSize: 14, marginLeft: 2 }}>▶</span>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '8rem 2rem', maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
            Live Experience
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(36px, 5vw, 72px)',
              color: 'var(--off-white)',
              lineHeight: 1.1,
              marginBottom: '2rem',
            }}
          >
            Bring Ishqaar to
            <br />
            <em style={{ color: 'var(--crimson-bright)' }}>your stage</em>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 20, fontStyle: 'italic', maxWidth: 500, margin: '0 auto 3rem' }}>
            From intimate gatherings to grand weddings, we craft musical experiences that linger long after the last note.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/shows"
              className="home-cta home-cta-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px 48px',
                background: 'var(--crimson)',
                color: 'var(--off-white)',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                transition: 'background 0.3s',
              }}
            >
              Explore Live Shows
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <style>{`
        @media (hover: hover) {
          .home-cta-primary:hover {
            background: var(--crimson-bright) !important;
          }

          .home-cta-secondary:hover {
            background: rgba(139,26,26,0.2) !important;
            border-color: rgba(201,169,110,0.5) !important;
          }
        }

        @media (max-width: 1024px) {
          .home-two-col {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }

        @media (max-width: 768px) {
          .home-music-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </PageTransition>
  )
}
