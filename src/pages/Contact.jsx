import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Instagram, Mail } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
    color: 'var(--off-white)', fontFamily: 'var(--font-body)', fontSize: 17,
    padding: '14px 18px', outline: 'none', transition: 'border-color 0.3s',
  }

  return (
    <PageTransition>
      {/* HEADER */}
      <div style={{ padding: '10rem 2rem 6rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 60% at 50% 80%, rgba(139,26,26,0.12) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <motion.div className="section-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ marginBottom: '1.5rem' }}>Get In Touch</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(52px, 7vw, 100px)', color: 'var(--off-white)', lineHeight: 0.95 }}>
            Let's make<br /><em style={{ color: 'var(--crimson-bright)' }}>music</em><br />together
          </motion.h1>
        </div>
      </div>

      {/* CONTACT CONTENT */}
      <section style={{ padding: '8rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '6rem' }}>
          
          {/* Info */}
          <div>
            <div className="section-label" style={{ marginBottom: '2rem' }}>Contact Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginBottom: '4rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: 8 }}>Phone / WhatsApp</div>
                <a href="tel:+917976561448" style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--off-white)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Phone size={18} style={{ color: 'var(--crimson)' }} />
                  +91 79765 61448
                </a>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: 8 }}>Instagram</div>
                <a href="https://instagram.com/ishqaar.music" target="_blank" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--off-white)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Instagram size={18} style={{ color: 'var(--crimson)' }} />
                  @ishqaar.music
                </a>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--crimson-bright)', marginBottom: 8 }}>Email</div>
                <a href="mailto:bookings@ishqaar.music" style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400, color: 'var(--off-white)', display: 'flex', alignItems: 'center', gap: 12, fontStyle: 'italic' }}>
                  <Mail size={18} style={{ color: 'var(--crimson)' }} />
                  bookings@ishqaar.music
                </a>
              </div>
            </div>

            <div style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '3px solid var(--crimson)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 20, color: 'var(--gold)', lineHeight: 1.6 }}>
                "We take on limited bookings each month to ensure every performance is given our full heart."
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            {!submitted ? (
              <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="section-label" style={{ marginBottom: '1rem' }}>Send an Inquiry</div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Full Name *</label>
                    <input type="text" required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--crimson)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Phone</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--crimson)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Email *</label>
                  <input type="email" required placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--crimson)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Event Type *</label>
                  <select required value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={e => e.target.style.borderColor = 'var(--crimson)'} onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  >
                    <option value="" style={{ background: 'var(--surface)' }}>Select event type...</option>
                    <option value="wedding" style={{ background: 'var(--surface)' }}>Wedding</option>
                    <option value="corporate" style={{ background: 'var(--surface)' }}>Corporate Event</option>
                    <option value="private" style={{ background: 'var(--surface)' }}>Private Party</option>
                    <option value="festival" style={{ background: 'var(--surface)' }}>Festival / Concert</option>
                    <option value="collab" style={{ background: 'var(--surface)' }}>Collaboration</option>
                    <option value="other" style={{ background: 'var(--surface)' }}>Other</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Your Message</label>
                  <textarea rows={5} placeholder="Tell us about your event, date, location, and anything else we should know..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical', fontStyle: 'italic' }}
                    onFocus={e => e.target.style.borderColor = 'var(--crimson)'} onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>

                <motion.button type="submit" whileHover={{ scale: 1.02, background: 'var(--crimson-bright)' }} whileTap={{ scale: 0.97 }}
                  style={{ padding: '16px 36px', background: 'var(--crimson)', color: 'var(--off-white)', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.25em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background 0.3s', alignSelf: 'flex-start' }}>
                  Send Inquiry →
                </motion.button>
              </motion.form>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '6rem 2rem' }}>
                <div style={{ fontSize: 60, marginBottom: '1.5rem' }}>♫</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 40, color: 'var(--off-white)', marginBottom: '1rem' }}>Message Sent</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 20, color: 'var(--muted)', lineHeight: 1.7 }}>
                  Thank you, {form.name}. We'll be in touch soon.<br />
                  Meanwhile — let the music play.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; gap: 3rem !important; }
          form > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </PageTransition>
  )
}
