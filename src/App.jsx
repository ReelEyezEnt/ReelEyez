
import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'

const services = [
  {
    title: 'Sports Coverage',
    desc: 'Game-day videography, player highlights, team recaps, recruiting edits, and social-ready reels for schools, athletes, and families.',
  },
  {
    title: 'Music Videos',
    desc: 'Performance visuals and cinematic storytelling for artists who want polished edits and a stronger brand presence.',
  },
  {
    title: 'Events & Recaps',
    desc: 'Retirement parties, celebrations, school events, community events, and branded recap videos that capture the full experience.',
  },
  {
    title: 'Creative Content',
    desc: 'Aerial footage, behind-the-scenes visuals, promo content, podcasts, vlogs, and vertical edits tailored for YouTube, TikTok, Instagram, and more.',
  },
]

const packages = [
  {
    name: '1 Game Sports Package',
    price: '$75',
    bestFor: 'Quick player or team highlight coverage',
    features: [
      '1 highlight video up to 1 minute',
      '5 professionally edited photos',
      'Fast turnaround in 5–7 business days',
      'Ideal for athletes, parents, and teams',
    ],
  },
  {
    name: '2 Game Sports Package',
    price: '$140',
    bestFor: 'More coverage across multiple games',
    features: [
      '2 highlight videos up to 1 minute each',
      '10 professionally edited photos',
      'Fast turnaround in 5–7 business days',
      'Great for building player exposure',
    ],
  },
  {
    name: '3 Game Sports Package',
    price: '$300',
    bestFor: 'Extended sports storytelling',
    features: [
      '1 min 30 sec to 2 min highlight video',
      '20 professionally edited photos',
      'Fast turnaround in 5–7 business days',
      'Best for premium athlete coverage',
    ],
  },
  {
    name: 'Basic Video Package',
    price: '$150',
    bestFor: 'Simple production coverage',
    features: [
      'Up to 2 hours of on-site filming',
      'Basic editing, color correction, and audio sync',
      'One revision included',
      'Final delivery in 1080p',
    ],
  },
  {
    name: 'Standard Video Package',
    price: '$250',
    bestFor: 'Balanced cinematic coverage',
    features: [
      'Up to 4 hours of on-site filming',
      'Full editing',
      'One round of revisions',
      'Social media preview clip included',
      'Final delivery in 1080p or 4K',
    ],
  },
  {
    name: 'Premium Video Package',
    price: '$500',
    bestFor: 'Full cinematic production',
    features: [
      'Up to 6 hours of on-site filming',
      'Cinematic editing',
      'Two rounds of revisions',
      '1-minute social media teaser plus full-length version',
      'Final delivery in 4K',
    ],
  },
]

const photoReel = [
  { src: '/concord-basketball.png', alt: 'Concord basketball portrait' },
  { src: '/free-throw.jpeg', alt: 'Basketball free throw focus' },
  { src: '/football-media-day.jpeg', alt: 'Football media day portrait' },
  { src: '/c8.jpg', alt: 'Christiana basketball portrait' },
  { src: '/christiana-starting-5.jpg', alt: 'Christiana starting five' },
  { src: '/prestin-1-3.jpg', alt: 'Prestin game photo' },
  { src: '/prestin-3pt.jpg', alt: 'Prestin three point shot' },
  { src: '/pic-12.jpeg', alt: 'Flag football action' },
  { src: '/pic-13.jpeg', alt: 'Flag football game action' },
  { src: '/flag-1.jpeg', alt: 'Football pass play' },
  { src: '/flag-2.jpeg', alt: 'Football route action' },
  { src: '/chace-qb-scramble.jpeg', alt: 'Quarterback scramble' },
  { src: '/chace-qb-bench.jpeg', alt: 'Quarterback bench portrait' },
  { src: '/chace-qb-3.jpeg', alt: 'Quarterback portrait under lights' },
  { src: '/dsc04037.jpeg', alt: 'Football night game portrait' },
]

const videos = [
  {
    title: 'Bluskiii Live Performance at Iconz Lounge',
    embed: 'https://www.youtube.com/embed/efK-wl9b2EQ',
    desc: 'Featured cinematic work from the ReelEyez YouTube portfolio.',
  },
  {
    title: 'Bluskiii "My Vows"',
    embed: 'https://www.youtube.com/embed/-ZWXxwm1yLY',
    desc: 'Additional visual storytelling work showing range and editing style.',
  },
  {
    title: 'Bluskiii "Hope I find love"',
    embed: 'https://www.youtube.com/embed/Y5IwElqlibg',
    desc: 'Another example of polished delivery and cinematic pacing.',
  },
  {
    title: 'Bumpers Family BBQ',
    embed: 'https://www.youtube.com/embed/BcHkKi8MIIU',
    desc: 'Portfolio content that helps clients understand your finished look.',
  },
]

const instagramReels = [
  { title: 'Featured Instagram Reel 1', url: 'https://www.instagram.com/reel/DUTC4gekaJu/', thumb: '/prestin-3pt.jpg' },
  { title: 'Featured Instagram Reel 2', url: 'https://www.instagram.com/reel/DUYkw7DkRLQ/', thumb: '/christiana-starting-5.jpg' },
  { title: 'Featured Instagram Reel 3', url: 'https://www.instagram.com/reel/DUagtGOERVl/', thumb: '/chace-qb-scramble.jpeg' },
  { title: 'Featured Instagram Reel 4', url: 'https://www.instagram.com/reel/DVkxswnjebQ/', thumb: '/flag-2.jpeg' },
  { title: 'Featured Instagram Reel 5', url: 'https://www.instagram.com/reel/DU1NbqYkVYT/', thumb: '/dsc04037.jpeg' },
]

const socialLinks = [
  { name: 'Instagram', url: 'https://www.instagram.com/reeleyezent/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@reeleyezent' },
  { name: 'YouTube', url: 'https://www.youtube.com/' },
  { name: 'Facebook', url: 'https://www.facebook.com/' },
  { name: 'X', url: 'https://x.com/' },
  { name: 'Book / Purchase', url: 'https://app.zenfolio.com' },
]

function Layout({ children }) {
  const location = useLocation()
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container nav-wrap">
          <Link to="/" className="brand">
            <img src="/logo-a.png" alt="ReelEyez Entertainment logo" className="brand-logo" />
            <div>
              <div className="brand-name">ReelEyez Entertainment</div>
              <div className="brand-tag">Film Everything</div>
            </div>
          </Link>

          <nav className="nav">
            {[
              ['/', 'Home'],
              ['/portfolio', 'Portfolio'],
              ['/pricing', 'Pricing'],
              ['/passport', 'Passport'],
              ['/socials', 'Socials'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <Link key={to} to={to} className={location.pathname === to ? 'nav-btn active' : 'nav-btn'}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="container footer-wrap">
          <div>ReelEyez Entertainment</div>
          <div>#FilmEverything</div>
        </div>
      </footer>
    </div>
  )
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p className="section-text">{text}</p> : null}
    </div>
  )
}

function Card({ children, className = '' }) {
  return <div className={`card ${className}`.trim()}>{children}</div>
}

function PhotoSlideshow({ images }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [images.length])

  return (
    <div className="slideshow">
      <img src={images[index].src} alt={images[index].alt} className="slideshow-main" />
      <div className="slideshow-dots">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? 'dot active' : 'dot'}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function HomePage() {
  return (
    <Layout>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="pill">Videography • Photography • Creative Media</div>
              <h1>
                Cinematic visuals for
                <span>sports, artists, events,</span>
                <span className="accent">and unforgettable moments.</span>
              </h1>
              <p className="lead">
                ReelEyez Entertainment creates powerful media that helps athletes, artists, schools,
                families, and brands tell their story.
              </p>

              <div className="cta-row">
                <Link className="primary-btn" to="/portfolio">View Portfolio</Link>
                <Link className="secondary-btn" to="/pricing">View Packages</Link>
                <Link className="ghost-accent-btn" to="/contact">Book a Shoot</Link>
              </div>

              <div className="stats-grid">
                <Card><div className="stat-title accent">Sports</div><div className="stat-text">Highlights, recruiting edits, team recaps</div></Card>
                <Card><div className="stat-title silver">Music</div><div className="stat-text">Performance visuals and artist branding</div></Card>
                <Card><div className="stat-title accent">Events</div><div className="stat-text">Community moments, recaps, celebrations</div></Card>
              </div>
            </div>

            <div className="hero-media">
              <Card className="hero-large">
                <img src="/c8.jpg" alt="Christiana basketball athlete" />
              </Card>
              <Card>
                <img src="/prestin-3pt.jpg" alt="Basketball action shot" />
              </Card>
              <Card>
                <img src="/chace-qb-3.jpeg" alt="Football player portrait" />
              </Card>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow="Services"
              title="Built for clients who want content that feels premium"
              text="A cinematic black, silver, green, and white experience designed to help clients quickly understand your value."
            />
            <div className="grid four">
              {services.map((service) => (
                <Card key={service.title}>
                  <div className="bar" />
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}

function PortfolioPage() {
  return (
    <Layout>
      <main className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Portfolio"
            title="A broader look at the ReelEyez visual style"
            text="Explore sports, event, and creative visual storytelling through a living photo reel, YouTube work, and featured Instagram reels."
          />

          <Card className="photo-reel-card">
            <div className="reels-head">
              <div>
                <p className="eyebrow">Photo Reel</p>
                <h3>Moving slideshow of recent work</h3>
              </div>
            </div>
            <div className="photo-reel-layout">
              <PhotoSlideshow images={photoReel} />
              <div className="thumb-grid">
                {photoReel.slice(0, 6).map((item) => (
                  <img key={item.src} src={item.src} alt={item.alt} className="thumb-image" />
                ))}
              </div>
            </div>
          </Card>

          <div className="grid two section-top">
            {videos.map((video) => (
              <Card key={video.title} className="video-card">
                <div className="video-wrap">
                  <iframe
                    src={video.embed}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <h3>{video.title}</h3>
                <p>{video.desc}</p>
              </Card>
            ))}
          </div>

          <Card className="section-top">
            <div className="reels-head">
              <div>
                <p className="eyebrow">Instagram Reels</p>
                <h3>Featured ReelEyez content</h3>
              </div>
              <a className="secondary-link" href="https://www.instagram.com/reeleyezent/" target="_blank" rel="noreferrer">
                Open Instagram
              </a>
            </div>

            <div className="grid three section-top-small">
              {instagramReels.map((item) => (
                <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="reel-thumb-link">
                  <img src={item.thumb} alt={item.title} className="reel-thumb-image" />
                  <div className="reel-thumb-overlay">
                    <div className="eyebrow">Instagram Reel</div>
                    <div className="reel-title">{item.title}</div>
                  </div>
                </a>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </Layout>
  )
}

function PricingPage() {
  const navigate = useNavigate()

  return (
    <Layout>
      <main className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Pricing"
            title="Clear packages to help clients book faster"
            text="Starter package cards based on the pricing you shared."
          />

          <div className="grid three">
            {packages.map((pkg, idx) => (
              <Card key={pkg.name} className={idx === 1 ? 'price-card featured' : 'price-card'}>
                <div className="eyebrow">{pkg.bestFor}</div>
                <h3>{pkg.name}</h3>
                <div className="price">{pkg.price}</div>
                <div className="feature-list">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="feature-item">{feature}</div>
                  ))}
                </div>
                <button
                  className="primary-light-btn"
                  onClick={() => navigate('/contact', { state: { selectedPackage: pkg.name } })}
                >
                  Choose This Package
                </button>
              </Card>
            ))}
          </div>

          <Card className="section-top">
            <p className="eyebrow">Package notes</p>
            <div className="notice">
              Custom quotes can still be offered for larger productions, music videos, podcasts,
              vlogs, recurring sports coverage, and long-form branded storytelling.
            </div>
            <h3>Optional add-ons</h3>
            <div className="grid four section-top-small">
              {['Drone coverage', 'Extra highlight reel', 'Rush turnaround', 'Additional shooting time'].map((item) => (
                <div key={item} className="feature-item">{item}</div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </Layout>
  )
}

function SocialsPage() {
  return (
    <Layout>
      <main className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Socials"
            title="Follow ReelEyez across every platform"
            text="Use this page as your all-in-one social hub so traffic stays on your website first."
          />
          <div className="grid three">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="social-card">
                <div className="eyebrow">Official Link</div>
                <h3>{social.name}</h3>
                <p>Open the {social.name} page</p>
              </a>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  )
}

function PassportPage() {
  return (
    <Layout>
      <main className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Passport Photos"
            title="Professional passport photos — and we can travel to you"
            text="Common chain pricing for passport photos is in the mid-to-high teens. ReelEyez is positioned about 20% below common chain pricing for the standard option, with a mobile service option for convenience."
          />

          <div className="grid three">
            <Card className="price-card">
              <div className="eyebrow">Most affordable</div>
              <h3>Standard Passport Photos</h3>
              <div className="price">$14</div>
              <div className="feature-list">
                <div className="feature-item">2 compliant passport photos</div>
                <div className="feature-item">Quick turnaround</div>
                <div className="feature-item">Clean white background setup</div>
              </div>
            </Card>

            <Card className="price-card featured">
              <div className="eyebrow">Mobile convenience</div>
              <h3>We Travel To You</h3>
              <div className="price">$24</div>
              <div className="feature-list">
                <div className="feature-item">Mobile passport photo service</div>
                <div className="feature-item">Travel included locally</div>
                <div className="feature-item">Great for families and busy clients</div>
              </div>
            </Card>

            <Card className="price-card">
              <div className="eyebrow">Optional add-ons</div>
              <h3>Extras</h3>
              <div className="price">+$5</div>
              <div className="feature-list">
                <div className="feature-item">Digital copy</div>
                <div className="feature-item">Additional print set</div>
                <div className="feature-item">Extra subject same stop</div>
              </div>
            </Card>
          </div>

          <Card className="section-top">
            <h3>Why book with ReelEyez?</h3>
            <p>We come to you — no waiting in line at chain stores. Great for parents, travelers, seniors, and clients who want a quicker, more personal experience.</p>
            <div className="cta-row section-top-small">
              <Link className="primary-btn" to="/contact">Book Passport Photos</Link>
            </div>
          </Card>
        </div>
      </main>
    </Layout>
  )
}

function ContactPage() {
  const location = useLocation()
  const selectedFromState = location.state?.selectedPackage || ''
  const [selectedPackage, setSelectedPackage] = useState(selectedFromState)

  useEffect(() => {
    if (selectedFromState) setSelectedPackage(selectedFromState)
  }, [selectedFromState])

  const submitLabel = useMemo(() => {
    return selectedPackage ? `Send Inquiry for ${selectedPackage}` : 'Send Inquiry'
  }, [selectedPackage])

  return (
    <Layout>
      <main className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Contact"
            title="Booking request form"
            text="Clients can submit this booking form to request a shoot. Please include your selected package inside the form so we can respond faster."
          />

          <div className="split contact-split">
            <Card>
              <div className="notice">
                Clients can submit this booking form to request a shoot. The form is wired to send an email request to ReelEyez Entertainment.
              </div>

              <form
                className="booking-form"
                action="https://formsubmit.co/reeleyezent.302@gmail.com"
                method="POST"
              >
                <input type="hidden" name="_subject" value="New ReelEyez website inquiry" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://reeleyezent.com/contact" />
                <input name="client_name" placeholder="Client name" required />
                <input name="phone" placeholder="Phone number" required />
                <input className="full" name="email" type="email" placeholder="Email address" required />
                <input
                  className="full"
                  name="service"
                  placeholder="What service are you interested in?"
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  required
                />
                <textarea
                  className="full"
                  name="project_details"
                  placeholder="Tell me about your project, date, location, and what package you are choosing."
                  required
                />
                <button className="primary-btn" type="submit">{submitLabel}</button>
              </form>
            </Card>

            <div className="stack">
              <Card>
                <h3>Business contact</h3>
                <div className="contact-lines">
                  <div>reeleyezent.302@gmail.com</div>
                  <div>302-514-7731</div>
                  <div>Serving sports, music, events, passport photos, podcasts, vlogs, and creative visual content</div>
                </div>
              </Card>

              <Card className="accent-card">
                <h3>Security + fast alerts setup</h3>
                <p>
                  This version uses a hosted form endpoint so website inquiries can submit instead of doing nothing.
                  You may need to confirm the email destination the first time the service sends you a verification message.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/passport" element={<PassportPage />} />
      <Route path="/socials" element={<SocialsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
