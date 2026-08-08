import Nav from './components/Nav'
import CodeEditor from './components/CodeEditor'
import ScrollRevealInit from './components/ScrollRevealInit'

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

const MARQUEE_ITEMS = [
  'HTML5','CSS3','JavaScript','TypeScript','React','Next.js','WordPress',
  'Tailwind CSS','Figma','Node.js','Git','GitHub','MySQL','REST API',
  'PHP','Vercel','SEO','Responsive Design',
]

export default function Page() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">

            <div className="hero-text">
              <div className="avail-badge">
                <span className="badge-dot"></span>
                Available for new projects
              </div>
              <div className="hero-rule">Web Developer</div>
              <h1>
                I Build Fast,<br />
                <em>Beautiful</em><br />
                Websites.
              </h1>
              <p className="hero-sub">
                No bloated templates, no confusing dashboards — just clean, fast sites
                that load in under 3 seconds and help small businesses look professional
                and get found online.
              </p>
              <div className="chip-row">
                <span className="chip">HTML / CSS / JS</span>
                <span className="chip">React</span>
                <span className="chip">Next.js</span>
                <span className="chip">WordPress</span>
              </div>
              <div className="hero-btns">
                <a className="btn btn-primary" href="#contact">
                  Start a project <ArrowRight />
                </a>
                <a className="btn btn-ghost" href="#work">See my work</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-circle"></div>
              <div className="hero-circle-ring"></div>
              <CodeEditor />
            </div>

          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="marquee-item" key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* ABOUT — dark bg: NO reveal on children (opacity:0 on dark bg = black void) */}
      <section className="about-section" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-fade-left">
              <div className="about-label">About Me</div>
              <h2>
                I&apos;m Sarath S, a freelance<br />
                web developer who builds<br />
                sites that <em>actually work.</em>
              </h2>
              <p className="about-text">
                With 3+ years of experience, I&apos;ve helped small business owners — cafes,
                photographers, tradespeople, and consultants — get online quickly and
                affordably. I write every line of code by hand: no templates, no drag-and-drop
                builders. Just fast, clean, professional websites.
              </p>
              <a className="about-link" href="#contact">
                Work with me <ArrowRight />
              </a>
            </div>

            <div className="about-stats about-fade-right">
              <div className="about-stat">
                <div className="about-stat-num">20<span>+</span></div>
                <div className="about-stat-label">Projects delivered</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-num">15<span>+</span></div>
                <div className="about-stat-label">Happy clients</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-num">3<span>+ yrs</span></div>
                <div className="about-stat-label">Experience</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-num">&lt;3<span>s</span></div>
                <div className="about-stat-label">Avg. page load time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head reveal">
              <span className="eyebrow">Pricing &amp; packages</span>
              <h2>Simple, Fixed Prices</h2>
              <p>No hourly surprises. Pick a package, know the full cost upfront — work starts the same day.</p>
            </div>
            <a className="view-all reveal d1" href="#contact">
              Get a free quote <ArrowRight />
            </a>
          </div>
          <div className="services-grid">

            {/* Starter */}
            <div className="service-card reveal">
              <div className="service-top">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                </div>
                <div className="service-price">
                  <span className="service-price-from">starting from</span>
                  <span className="service-price-amount"><span className="currency">$</span>120</span>
                </div>
              </div>
              <div className="service-tier">01 · Starter</div>
              <h3>One-page site</h3>
              <p className="service-desc">A single polished landing page: who you are, what you offer, and how to reach you. Live in 3–5 days.</p>
              <ul className="service-features">
                <li>Custom-coded HTML / CSS / JS</li>
                <li>Mobile-first, fully responsive</li>
                <li>Contact form or WhatsApp button</li>
                <li>Google-ready (meta tags + sitemap)</li>
              </ul>
              <a className="service-cta" href="#contact">Get started <ArrowRight /></a>
            </div>

            {/* Standard */}
            <div className="service-card service-pop">
              <div className="service-top">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h6"/><rect x="14" y="10" width="8" height="10" rx="1"/></svg>
                </div>
                <div className="service-price">
                  <span className="service-price-from">starting from</span>
                  <span className="service-price-amount"><span className="currency">$</span>199</span>
                </div>
              </div>
              <div className="service-tier">02 · Standard <span className="service-badge">Most popular</span></div>
              <h3>Multi-page business site</h3>
              <p className="service-desc">Home, About, Services &amp; Contact — built to load fast and look right on every phone, tablet, and desktop.</p>
              <ul className="service-features">
                <li>Up to 5 pages, all custom-coded</li>
                <li>Smooth animations &amp; interactions</li>
                <li>Fast load — under 2 s on mobile</li>
                <li>Basic SEO setup &amp; Google Analytics</li>
                <li>14-day post-launch support</li>
              </ul>
              <a className="service-cta" href="#contact">Get started <ArrowRight /></a>
            </div>

            {/* Refresh */}
            <div className="service-card reveal d2">
              <div className="service-top">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>
                </div>
                <div className="service-price">
                  <span className="service-price-from">starting from</span>
                  <span className="service-price-amount"><span className="currency">$</span>99</span>
                </div>
              </div>
              <div className="service-tier">03 · Refresh</div>
              <h3>Fix an existing site</h3>
              <p className="service-desc">Slow, outdated, or broken on mobile? I&apos;ll clean it up without a full rebuild — fast and affordable.</p>
              <ul className="service-features">
                <li>Speed &amp; performance audit</li>
                <li>Mobile layout fixes</li>
                <li>Broken links &amp; image repairs</li>
                <li>Copy or design updates</li>
              </ul>
              <a className="service-cta" href="#contact">Get started <ArrowRight /></a>
            </div>

            {/* WordPress */}
            <div className="service-card reveal d3">
              <div className="service-top">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/></svg>
                </div>
                <div className="service-price">
                  <span className="service-price-from">starting from</span>
                  <span className="service-price-amount"><span className="currency">$</span>49</span>
                </div>
              </div>
              <div className="service-tier">04 · WordPress</div>
              <h3>WordPress quick edits</h3>
              <p className="service-desc">Swap images, update text, fix a broken page, or add a blog post — fast turnaround, no rebuild needed.</p>
              <ul className="service-features">
                <li>Content &amp; image updates</li>
                <li>Plugin installs &amp; configuration</li>
                <li>Page builder edits (Elementor, Divi)</li>
                <li>Theme tweaks &amp; bug fixes</li>
              </ul>
              <a className="service-cta" href="#contact">Get started <ArrowRight /></a>
            </div>

          </div>
        </div>
      </section>

      {/* PROCESS — dark bg: NO reveal (same reason as about) */}
      <section id="process" className="process-section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps, start to launch.</h2>
            <p>A simple, no-surprises process built around your schedule.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3>Quick call</h3>
              <p>15 minutes to understand what you need, what you don&apos;t, and what would make this worth it.</p>
            </div>
            <div className="step-card">
              <div className="step-num">02</div>
              <h3>Fixed quote</h3>
              <p>You get a clear price before any work starts. No hourly billing, no scope creep.</p>
            </div>
            <div className="step-card">
              <div className="step-num">03</div>
              <h3>Build</h3>
              <p>I build it and share a live preview link as I go. Feedback is simple — no tech knowledge needed.</p>
            </div>
            <div className="step-card">
              <div className="step-num">04</div>
              <h3>Launch</h3>
              <p>Site goes live on your domain. I&apos;ll show you how to update content yourself, if you want to.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head reveal">
              <span className="eyebrow">Recent work</span>
              <h2>Featured Projects</h2>
              <p>Each one built from scratch — no themes, no page builders.</p>
            </div>
            <a className="view-all reveal d1" href="#contact">
              Start a project <ArrowRight />
            </a>
          </div>
          <div className="work-grid">

            <div className="work-card reveal">
              <div className="work-thumb work-thumb-1">
                <div className="work-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"/>
                    <line x1="6" x2="6" y1="2" y2="8"/><line x1="10" x2="10" y1="2" y2="8"/><line x1="14" x2="14" y1="2" y2="8"/>
                  </svg>
                </div>
              </div>
              <div className="work-info">
                <div className="work-tags"><span className="work-tag">HTML / CSS</span><span className="work-tag">One-page</span></div>
                <h3>Local Cafe — landing page</h3>
                <p>Menu, opening hours, and Google Maps embed. Loads in under 1 second on mobile.</p>
              </div>
            </div>

            <div className="work-card reveal d1">
              <div className="work-thumb work-thumb-2">
                <div className="work-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/>
                    <circle cx="12" cy="13" r="3"/>
                  </svg>
                </div>
              </div>
              <div className="work-info">
                <div className="work-tags"><span className="work-tag">React</span><span className="work-tag">Portfolio</span></div>
                <h3>Photographer — portfolio site</h3>
                <p>Gallery with lazy-loaded images, a contact form, and a fullscreen image viewer.</p>
              </div>
            </div>

            <div className="work-card reveal d2">
              <div className="work-thumb work-thumb-3">
                <div className="work-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
              </div>
              <div className="work-info">
                <div className="work-tags"><span className="work-tag">Next.js</span><span className="work-tag">Service site</span></div>
                <h3>Local Plumber — service site</h3>
                <p>Mobile-first, click-to-call design with service list and a Google Reviews section.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi-section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Kind words</span>
            <h2>What clients say.</h2>
            <p>Honest quotes from real projects.</p>
          </div>
          <div className="testi-grid">

            <div className="testi-card reveal">
              <div className="testi-stars">{[...Array(5)].map((_,i) => <span className="star" key={i}>★</span>)}</div>
              <p className="testi-text">
                &ldquo;Sarath delivered exactly what I asked for — no upselling, no confusion. The site looked
                better than I imagined and was live in four days. I&apos;d hire him again without hesitating.&rdquo;
              </p>
              <div className="testi-author">
                <div className="testi-avatar">J</div>
                <div><div className="testi-name">James R.</div><div className="testi-role">Owner, Riverstone Café</div></div>
              </div>
            </div>

            <div className="testi-card reveal d1">
              <div className="testi-stars">{[...Array(5)].map((_,i) => <span className="star" key={i}>★</span>)}</div>
              <p className="testi-text">
                &ldquo;My old site was embarrassing on mobile. Sarath fixed it over a weekend for a fair price
                and explained everything clearly. Very professional, very fast.&rdquo;
              </p>
              <div className="testi-author">
                <div className="testi-avatar">M</div>
                <div><div className="testi-name">Maria T.</div><div className="testi-role">Freelance Photographer</div></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <div className="wrap">
          <div className="cta-card reveal">
            <span className="cta-pre">Let&apos;s work together</span>
            <h2>Have a Project<br /><em>in Mind?</em></h2>
            <p>Tell me what you need. I&apos;ll reply with a clear fixed quote — usually within 24 hours.</p>
            <div className="cta-btns">
              <a className="btn btn-amber" href="mailto:software@90daysales.com">
                Get in touch <ArrowRight />
              </a>
              <a className="btn btn-ghost-light" href="#services">View packages</a>
            </div>
            <div className="cta-dots" aria-hidden="true">
              <div className="cta-dot"></div><div className="cta-dot"></div>
              <div className="cta-dot"></div><div className="cta-dot"></div>
              <div className="cta-dot"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="footer-inner">
            <div className="footer-logo">sarath<span>.</span>s</div>
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#work">Work</a>
              <a href="#process">Process</a>
              <a href="mailto:software@90daysales.com">Contact</a>
            </div>
            <div>© 2026 Sarath S · HTML, CSS &amp; JS</div>
          </div>
        </div>
      </footer>

      <ScrollRevealInit />
    </>
  )
}
