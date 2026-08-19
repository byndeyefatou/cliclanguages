import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Nos services', href: '#services' },
  { label: 'Pourquoi CLIC', href: '#pourquoi' },
  { label: 'Entreprises', href: '#entreprises' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    category: 'Formation',
    title: 'Langues & compétences',
    items: ['Anglais professionnel', 'Autres langues selon vos besoins'],
    icon: 'M5 8l6 6M4 14l6-6 2-2M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6',
  },
  {
    category: 'Préparation',
    title: 'Examens internationaux',
    items: ['TOEFL, TOEIC, IELTS', 'Duolingo English Test'],
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
  {
    category: 'Communication',
    title: 'Prise de parole',
    items: ['Prise de parole en public', 'Techniques de présentation'],
    icon: 'M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8',
  },
  {
    category: 'Communication',
    title: 'Réunions & négociation',
    items: ['Communication en réunion', 'Communication en négociation'],
    icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  },
  {
    category: 'Écrit',
    title: 'Rédaction professionnelle',
    items: ['Documents et rapports', 'Emails et contenus professionnels'],
    icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  },
  {
    category: 'International',
    title: 'Communication interculturelle',
    items: ['Équipes multinationales', 'Ateliers de communication'],
    icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  },
  {
    category: 'Accompagnement',
    title: 'Coaching & évaluation',
    items: ['Coaching de cadres et dirigeants', 'Évaluation du niveau de compétence'],
    icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6',
  },
  {
    category: 'Services linguistiques',
    title: 'Traduction & interprétation',
    items: ['Traduction professionnelle', 'Interprétation'],
    icon: 'M7 8l6 6M4 14l6-6 2-2M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6',
  },
]

const WHYS = [
  { title: 'Formateurs qualifiés et expérimentés', desc: 'Des experts de la formation linguistique et de la communication.', icon: 'M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5' },
  { title: 'Programmes sur mesure', desc: 'Des parcours construits à partir de vos objectifs réels.', icon: 'M4 6h16M4 12h10M4 18h7' },
  { title: 'Pédagogie interactive', desc: 'Apprendre en pratiquant, dans des situations professionnelles.', icon: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' },
  { title: 'Évaluation des progrès', desc: 'Un suivi régulier pour mesurer votre évolution.', icon: 'M18 20V10M12 20V4M6 20v-6' },
  { title: 'Présentiel, en ligne ou hybride', desc: 'Des formats flexibles selon vos contraintes.', icon: 'M20 3H4a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM8 21h8M12 17v4' },
  { title: 'Accompagnement personnalisé', desc: 'Un suivi humain à chaque étape du parcours.', icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM16 11l2 2 4-4' },
]

const STEPS = [
  { no: '01', title: 'Évaluer', descr: 'Comprendre votre niveau, vos besoins et vos objectifs.' },
  { no: '02', title: 'Personnaliser', descr: 'Définir un parcours adapté à vos enjeux professionnels.' },
  { no: '03', title: 'Développer', descr: 'Former, pratiquer et renforcer les compétences.' },
  { no: '04', title: 'Mesurer', descr: "Évaluer les progrès et ajuster l'accompagnement." },
]

const REASONS = [
  'Formations sur mesure pour vos équipes',
  'Accompagnement des collaborateurs',
  'Ateliers de communication professionnelle',
  'Formats présentiel, distanciel ou hybride',
  'Évaluation des niveaux de compétence',
  'Programmes adaptés à votre secteur',
]

const EXPERTISE = [
  { title: 'Expertise', text: 'Formation linguistique et communication professionnelle.' },
  { title: 'Expérience', text: "Une équipe de professionnels expérimentés du secteur." },
  { title: 'Réseau', text: 'Des formateurs qualifiés et des experts reconnus.' },
  { title: 'Résultats', text: 'Des compétences concrètes et mesurables.' },
]

function ClicLogo() {
  return (
    <a href="#accueil" className="logo-link" aria-label="CLIC — accueil">
      <img
        className="logo-image"
        src="https://clic-connect-communicate.lovable.app/__l5e/assets-v1/b38f5804-1d92-4ca9-adc1-72fb04f46008/clic-logo.png"
        alt="CLIC — Corporate Language & International Communication"
      />
    </a>
  )
}

function Button({ children, href, variant = 'primary' }: { children: React.ReactNode; href: string; variant?: 'primary' | 'secondary' | 'ghost' }) {
  return (
    <a href={href} className={`btn btn-${variant}`}>
      {children}
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container navbar">
        <ClicLogo />

        <nav className="nav-links" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <Button href="#test-de-niveau">Évaluer mon niveau</Button>
          <Button href="#contact" variant="secondary">Se connecter</Button>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section id="accueil" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            <span>Corporate Language &amp; International Communication</span>
          </div>

          <h1 className="hero-title">
            Communiquer avec confiance.
            <span className="text-accent">Évoluer avec impact.</span>
          </h1>

          <p className="lead">
            CLIC accompagne les professionnels et les organisations dans le développement de leurs compétences linguistiques et communicationnelles, pour réussir dans un <strong>monde connecté</strong>.
          </p>

          <div className="hero-actions">
            <Button href="#test-de-niveau">Évaluer mon niveau</Button>
            <Button href="#services" variant="secondary">Découvrir nos services</Button>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://clic-connect-communicate.lovable.app/assets/hero-meeting-lxZTyf6j.jpg"
            alt="Formation en communication professionnelle avec des cadres à Dakar"
          />
          <span className="decor decor-top-left" />
          <span className="decor decor-bottom-right" />
        </div>
      </div>
    </section>
  )
}

function IntroSection() {
  const items = [
    { title: 'Qui nous sommes', text: "Une équipe de formateurs et de professionnels de la communication d'entreprise.", icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
    { title: 'Notre ambition', text: 'Préparer les professionnels et les organisations aux échanges internationaux.', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
    { title: 'Notre approche', text: 'Des parcours sur mesure, une pédagogie interactive et un suivi mesurable.', icon: 'M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18' },
  ]

  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-heading centered">
          <h2 className="section-title">
            Des compétences linguistiques au service de vos <span className="text-accent">ambitions professionnelles.</span>
          </h2>
          <p className="section-copy">
            CLIC est un cabinet spécialisé dans la formation linguistique, la communication professionnelle et les services linguistiques. Notre mission : vous aider à communiquer efficacement et à atteindre vos objectifs dans un environnement international.
          </p>
        </div>

        <div className="feature-grid three-up">
          {items.map((item) => (
            <article key={item.title} className="feature-card intro-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" className="section section-surface">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Nos services</p>
          <h2 className="section-title">Une offre structurée autour de vos usages professionnels.</h2>
          <p className="section-copy">Formations, préparation aux examens, communication professionnelle et services linguistiques — pour les professionnels comme pour les entreprises.</p>
        </div>

        <div className="feature-grid four-up service-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="service-card">
              <div className="icon-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={service.icon} />
                </svg>
              </div>

              <div className="service-category">{service.category}</div>
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>
                    <span className="bullet" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="centered-cta">
          <Button href="#entreprises" variant="secondary">Découvrir nos services</Button>
        </div>
      </div>
    </section>
  )
}

function WhyClicSection() {
  return (
    <section id="pourquoi" className="section why-section">
      <span className="hero-orb" />
      <div className="container why-layout">
        <div className="section-heading why-heading">
          <p className="section-kicker alt">Pourquoi CLIC</p>
          <h2 className="section-title light">Une exigence de méthode, au service de résultats professionnels.</h2>
          <p className="section-copy light">Nous construisons chaque accompagnement autour d’un objectif clair, d’une pratique régulière et d’une mesure des progrès.</p>
        </div>

        <div className="feature-grid three-up why-grid">
          {WHYS.map((item) => (
            <article key={item.title} className="why-card">
              <div className="icon-wrap why-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ApproachSection() {
  return (
    <section className="section section-soft section-approach">
      <div className="container">
        <div className="section-heading approach-heading">
          <p className="section-kicker">Notre approche</p>
          <h2 className="section-title">Une méthodologie en quatre étapes.</h2>
        </div>

        <div className="approach-grid">
          <div className="step-grid">
            {STEPS.map((step) => (
              <div key={step.no} className="step-item">
                <div className="step-no">{step.no}</div>
                <div className="step-line" />
                <h3>{step.title}</h3>
                <p>{step.descr}</p>
              </div>
            ))}
          </div>

          <div className="approach-visual">
            <img
              src="https://clic-connect-communicate.lovable.app/assets/corporate-workshop-BObnZh9-.jpg"
              alt="Atelier de communication professionnelle"
            />
            <span className="decor decor-approach-left" />
            <span className="decor decor-approach-right" />
          </div>
        </div>
      </div>
    </section>
  )
}

function EntreprisesSection() {
  return (
    <section id="entreprises" className="section section-white">
      <div className="container enterprise-grid">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=900&fit=crop&auto=format"
          alt="Atelier de communication professionnelle avec une équipe en entreprise"
        />

        <div className="enterprise-panel">
          <p className="section-kicker alt">Entreprises</p>
          <h2 className="section-title light">Des solutions linguistiques pensées pour vos enjeux professionnels.</h2>

          <div className="enterprise-points">
            {REASONS.map((item) => (
              <div key={item} className="check-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="enterprise-cta">
            <Button href="#contact">Parler de votre besoin</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function LevelTestSection() {
  return (
    <section id="test-de-niveau" className="section level-test-section">
      <div className="container">
        <div className="level-banner">
          <div className="level-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2v8m0 0l3-3m-3 3l-3-3M3 18a9 9 0 0 1 18 0" />
            </svg>
          </div>

          <div className="level-copy">
            <h2 className="section-title compact">Vous connaissez votre objectif. Connaissez-vous votre niveau ?</h2>
            <p>Le test de niveau vous permettra d’évaluer vos compétences linguistiques et d’identifier le parcours le plus adapté à vos objectifs.</p>
          </div>

          <Button href="#contact">Évaluer mon niveau</Button>
        </div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  return (
    <section id="a-propos" className="section section-white">
      <div className="container expertise-grid">
        <div className="expertise-intro">
          <h2 className="section-title">Expertise. Expérience. Réseau. Résultats.</h2>
          <p>CLIC est une structure récente, portée par une équipe de professionnels expérimentés dans la formation linguistique et la communication internationale.</p>
          <p>Nous nous appuyons sur un réseau de formateurs qualifiés et d’experts reconnus pour proposer des solutions fiables, actuelles et impactantes.</p>
        </div>

        <div className="expertise-items">
          {EXPERTISE.map((item, idx) => (
            <div key={item.title} className={`expertise-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
              <div className="expertise-line" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCtaSection() {
  return (
    <section className="section final-cta-section">
      <div className="container final-cta-grid">
        <h2>Faisons de la communication un levier de réussite.</h2>

        <div className="cta-actions">
          <div>
            <p className="cta-label">Professionnel</p>
            <Button href="#test-de-niveau">Évaluer mon niveau</Button>
          </div>

          <div>
            <p className="cta-label">Entreprise</p>
            <Button href="#contact" variant="ghost">Parler à CLIC</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-box">
            <img
              src="https://clic-connect-communicate.lovable.app/__l5e/assets-v1/b38f5804-1d92-4ca9-adc1-72fb04f46008/clic-logo.png"
              alt="CLIC"
            />
          </div>

          <p>
            Nous aidons les professionnels et les organisations à communiquer efficacement et à atteindre leurs ambitions internationales.
          </p>

          <div className="social-list">
            {[
              { label: 'LinkedIn', href: undefined },
              { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61592223084033' },
              { label: 'Instagram', href: 'https://www.instagram.com/cliclanguages/' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                aria-disabled={!href}
                className={`social-link ${!href ? 'social-link-disabled' : ''}`}
                target={href ? '_blank' : undefined}
                rel={href ? 'noreferrer' : undefined}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {label === 'LinkedIn' && <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-6.5a1.5 1.5 0 0 0-3 0V21h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>}
                  {label === 'Facebook' && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" />}
                  {label === 'Instagram' && <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.4A4 4 0 1 1 11.4 8 4 4 0 0 1 16 11.4Z" /><circle cx="17.5" cy="6.5" r="1" /></>}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3>Navigation</h3>
          <ul className="footer-links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Accès</h3>
          <ul className="footer-links">
            {['Évaluer mon niveau', 'Espace apprenant', 'Se connecter'].map((item) => (
              <li key={item}><a href="#contact">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="contact-list">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.35z" />
              </svg>
              <a href="tel:+221771574172">+221 77 157 41 72</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" /><path d="m22 6-10 7L2 6" />
              </svg>
              <a href="mailto:cliclanguages@gmail.com">cliclanguages@gmail.com</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span>Yoff, Ouest Foire,<br />Villa n°94, Dakar</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© CLIC — Corporate Language &amp; International Communication. Tous droits réservés.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <WhyClicSection />
        <ApproachSection />
        <EntreprisesSection />
        <LevelTestSection />
        <ExpertiseSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  )
}
