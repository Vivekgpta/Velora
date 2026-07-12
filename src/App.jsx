import React, { useEffect, useRef, useState } from 'react';
import { dishes, galleryImages, testimonials, marqueeItems, WHATSAPP_NUMBER } from './data.js';

/* Reusable hook: adds `.in` when an element scrolls into view */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('in'); },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ as: Tag = 'div', className = '', children }) {
  const ref = useReveal();
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['story', 'menu', 'gallery', 'reviews', 'reserve'];

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="wrap">
          <nav>
            <a href="#" className="logo">VELORA<span>.</span></a>
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l}><a href={`#${l}`}>{l}</a></li>
              ))}
            </ul>
            <div className="nav-cta">
              <a href="#reserve" className="btn">Book a Table</a>
              <div className="burger" onClick={() => setMenuOpen(true)}>
                <span></span><span></span><span></span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <a key={l} href={`#${l}`} onClick={() => setMenuOpen(false)}>{l}</a>
        ))}
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="wrap hero-content">
        <div className="hero-loc eyebrow">Katara Hills · Bhopal</div>
        <h1>Velora<br /><em>Cafe &amp; Restaurant</em></h1>
        <p>An ultra-premium rooftop sanctuary where culinary craft meets cinematic ambience, set beneath a canopy of a thousand lights.</p>
        <div className="hero-actions">
          <a href="#reserve" className="btn filled">Reserve Your Evening →</a>
          <a href="#menu" className="btn ghost">Explore the Menu</a>
        </div>
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  );
}

function MarqueeStrip() {
  const loopItems = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        <span>{loopItems.map((item, i) => <React.Fragment key={i}>{item} ✦ </React.Fragment>)}</span>
      </div>
    </div>
  );
}

function Story() {
  return (
    <section className="story" id="story">
      <div className="wrap story-grid">
        <Reveal className="story-img">
          <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=80" alt="Velora architectural facade at dusk" />
          <div className="story-frame"></div>
        </Reveal>
        <Reveal className="story-copy">
          <div className="eyebrow">Our Story</div>
          <h2>A sanctuary above the city</h2>
          <p>Perched on the elevated terraces of Katara Hills, Velora was conceived as an escape — a place where Bhopal's evening sky becomes part of the menu. Sculpted arches, soft golden light, and the quiet luxury of attentive service.</p>
          <p>Every detail, from the curated cocktails to the hand-laid stone, is choreographed for one purpose: to make the ordinary feel extraordinary.</p>
          <div className="stat-row">
            <div className="stat"><b>12+</b><span>Curated Spaces</span></div>
            <div className="stat"><b>4.8★</b><span>Guest Rating</span></div>
            <div className="stat"><b>2021</b><span>Established</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">The Menu</div>
            <h2>Crafted with intention</h2>
          </div>
          <div className="right"><p>A curated selection from our seasonal carte — each plate a quiet study in flavour, texture and presentation.</p></div>
        </div>
        <div className="menu-grid">
          {dishes.map((d) => (
            <Reveal as="div" className="dish" key={d.name}>
              <div className="dish-img"><img src={d.img} alt={d.name} /></div>
              <span className="dish-tag">{d.tag}</span>
              <div className="dish-title-row"><h3>{d.name}</h3><span className="dish-price">{d.price}</span></div>
              <p>{d.desc}</p>
            </Reveal>
          ))}
        </div>
        <div className="menu-footnote">Full menu presented on arrival · Seasonal specials served daily</div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Gallery</div>
            <h2>Moments at Velora</h2>
          </div>
          <div className="right"><p>From cascading lights above the rooftop pool to intimate cabana evenings — every space tells its own story.</p></div>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((g) => (
            <div className="gallery-item" key={g.caption}>
              <img src={g.src} alt={g.caption} />
              <div className="gallery-caption">{g.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Words from Our Guests</div>
            <h2>Memorable by design</h2>
          </div>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <Reveal as="div" className="testimonial" key={t.name}>
              <div className="stars">★★★★★</div>
              <blockquote>"{t.quote}"</blockquote>
              <div className="who"><b>{t.name}</b>{t.role}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', guests: '', date: '', time: '', notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `Hello Velora, I'd like to reserve a table.%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Guests: ${form.guests}%0A` +
      `Date: ${form.date}%0A` +
      `Time: ${form.time}%0A` +
      `Notes: ${form.notes || '-'}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section className="reserve" id="reserve">
      <div className="wrap reserve-grid">
        <Reveal className="reserve-info">
          <div className="eyebrow">Reservations</div>
          <h2>Reserve your evening</h2>
          <p>Available daily · 6:00 PM – 11:30 PM · Confirmation sent via WhatsApp.</p>
          <div className="reserve-meta">
            <div><b>Location</b> — Katara Hills, Bhopal, MP 462043</div>
            <div><b>Phone</b> — +91 92852 56731</div>
            <div><b>Email</b> — reserve@velora.in</div>
          </div>
        </Reveal>

        <Reveal as="form" className="">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </div>
            <div className="field">
              <label>Phone</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91" required />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </div>
            <div className="field">
              <label>Guests</label>
              <input type="number" name="guests" min="1" value={form.guests} onChange={handleChange} placeholder="2" required />
            </div>
            <div className="field">
              <label>Date</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Time</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} required />
            </div>
            <div className="field full">
              <label>Special Occasion / Requests</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Anniversary, dietary preference, seating request..." />
            </div>
            <button type="submit" className="btn filled">Confirm via WhatsApp →</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">VELORA<span>.</span></a>
            <p>An ultra-premium rooftop dining destination in the heart of Katara Hills, Bhopal.</p>
          </div>
          <div className="col">
            <h4>Visit</h4>
            <p>Katara Hills</p>
            <p>Bhopal, MP 462043</p>
            <p>India</p>
          </div>
          <div className="col">
            <h4>Contact</h4>
            <p>+91 92852 56731</p>
            <p>reserve@velora.in</p>
            <p>Daily · 6 PM – 11:30 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Velora Cafe & Restaurant. All rights reserved.</span>
          <span>Crafted with care in Bhopal</span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Velora%2C%20I'd%20like%20to%20enquire%20about%20a%20reservation.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      ☎
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <MarqueeStrip />
      <Story />
      <Menu />
      <Gallery />
      <Reviews />
      <Reserve />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
