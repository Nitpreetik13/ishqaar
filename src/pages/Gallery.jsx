import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const galleryItems = [
  { id: 1, category: 'live', label: 'Live at Studio', size: 'tall', bg: 'linear-gradient(135deg, #1a0808 0%, #3d1010 100%)' },
  { id: 2, category: 'bts', label: 'Sound Check', size: 'wide', bg: 'linear-gradient(135deg, #0e1a1a 0%, #1a3333 100%)' },
  { id: 3, category: 'live', label: 'The Vocalist', size: 'square', bg: 'linear-gradient(135deg, #1a0d08 0%, #3d2010 100%)' },
  { id: 4, category: 'bts', label: 'Recording Session', size: 'tall', bg: 'linear-gradient(135deg, #0d0d1a 0%, #1a1a3d 100%)' },
  { id: 5, category: 'live', label: 'Wedding Performance', size: 'wide', bg: 'linear-gradient(135deg, #1a1408 0%, #3d3010 100%)' },
  { id: 6, category: 'bts', label: 'The Sitar', size: 'square', bg: 'linear-gradient(135deg, #0d1a0d 0%, #1a3d1a 100%)' },
  { id: 7, category: 'live', label: 'Tabla Solo', size: 'square', bg: 'linear-gradient(135deg, #1a0810 0%, #3d1025 100%)' },
  { id: 8, category: 'bts', label: 'Band Practice', size: 'wide', bg: 'linear-gradient(135deg, #1a1608 0%, #3d3515 100%)' },
  { id: 9, category: 'live', label: 'Keys Session', size: 'tall', bg: 'linear-gradient(135deg, #0a1a18 0%, #153d38 100%)' },
]

const categories = ['all', 'live', 'bts']

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = filter === 'all' ? galleryItems : galleryItems.filter(i => i.category === filter)

  return (
    <PageTransition>
      {/* HEADER */}
      <div style={{ padding: '10rem 2rem 6rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 70% at 70% 30%, rgba(139,26,26,0.1) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <motion.div className="section-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ marginBottom: '1.5rem' }}>Gallery</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(52px, 7vw, 100px)', color: 'var(--off-white)', lineHeight: 0.95 }}>
            Moments<br /><em style={{ color: 'var(--crimson-bright)' }}>frozen</em>
          </motion.h1>
        </div>
      </div>

      {/* FILTER */}
      <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', position: 'sticky', top: 80, background: 'rgba(10,8,8,0.95)', backdropFilter: 'blur(12px)', zIndex: 10 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: '1.5rem' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
                color: filter === cat ? 'var(--off-white)' : 'var(--muted)',
                background: filter === cat ? 'var(--crimson)' : 'transparent',
                border: '1px solid', borderColor: filter === cat ? 'var(--crimson)' : 'transparent',
                padding: '6px 16px', cursor: 'pointer', transition: 'all 0.3s',
              }}>
              {cat === 'all' ? 'All' : cat === 'bts' ? 'Behind The Scenes' : 'Live Shows'}
            </button>
          ))}
        </div>
      </div>

      {/* MASONRY GRID */}
      <section style={{ padding: '4rem 2rem 8rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ columns: '3 280px', columnGap: '1rem' }}>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                onClick={() => setLightbox(item)}
                style={{
                  breakInside: 'avoid', marginBottom: '1rem', cursor: 'pointer',
                  height: item.size === 'tall' ? 380 : item.size === 'wide' ? 220 : 280,
                  background: item.bg,
                  display: 'flex', alignItems: 'flex-end',
                  padding: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid rgba(139,26,26,0.15)',
                }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Shimmer overlay */}
                <motion.div
                  initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
                  style={{ position: 'absolute', inset: 0, background: 'rgba(139,26,26,0.15)', transition: '0.3s' }}
                />
                {/* Instrument silhouette hint */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.06, fontSize: 80, fontFamily: 'var(--font-display)' }}>
                  {['♪', '♫', '♩', '♬'][i % 4]}
                </div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.7)' }}>{item.label}</span>
                </div>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--crimson-bright)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontStyle: 'italic', color: 'var(--muted)', fontSize: 16, marginTop: '3rem' }}>
          * Replace placeholder tiles with actual high-res photos from your shoots *
        </motion.p>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={e => e.stopPropagation()}
              style={{ maxWidth: 700, width: '100%', background: lightbox.bg, aspectRatio: '16/10', position: 'relative', display: 'flex', alignItems: 'flex-end', padding: '2rem' }}>
              <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'white', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', padding: '8px', cursor: 'pointer', display: 'flex' }}>
                <X size={16} />
              </button>
              <div style={{ fontSize: 100, opacity: 0.1, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: 'var(--font-display)' }}>♫</div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, color: 'var(--off-white)' }}>{lightbox.label}</h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--crimson-bright)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{lightbox.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
