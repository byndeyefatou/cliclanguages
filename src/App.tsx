import { useState } from 'react'

const COLORS = {
  navy: '#1B2A50',
  gold: '#F5A518',
  turquoise: '#1DAEAA',
  background: '#FFFFFF',
  surface: '#F7F8FA',
  muted: '#6B7280',
  border: '#E5E7EB',
  white: '#FFFFFF',
}

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Nos services', href: '#services' },
  { label: 'Pourquoi CLIC', href: '#pourquoi' },
  { label: 'Entreprises', href: '#entreprises' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  { category: 'Formation', title: 'Langues & compétences', items: ['Anglais professionnel', 'Autres langues selon vos besoins'], icon: 'M5 8l6 6M4 14l6-6 2-2M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6' },
  { category: 'Préparation', title: 'Examens internationaux', items: ['TOEFL, TOEIC, IELTS', 'Duolingo English Test'], icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
  { category: 'Communication', title: 'Prise de parole', items: ['Prise de parole en public', 'Techniques de présentation'], icon: 'M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8' },
  { category: 'Communication', title: 'Réunions & négociation', items: ['Communication en réunion', 'Communication en négociation'], icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
  { category: 'Écrit', title: 'Rédaction professionnelle', items: ['Documents et rapports', 'Emails et contenus professionnels'], icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8' },
  { category: 'International', title: 'Communication interculturelle', items: ['Équipes multinationales', 'Ateliers de communication'], icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' },
  { category: 'Accompagnement', title: 'Coaching & évaluation', items: ['Coaching de cadres et dirigeants', 'Évaluation du niveau de compétence'], icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6' },
  { category: 'Services linguistiques', title: 'Traduction & interprétation', items: ['Traduction professionnelle', 'Interprétation'], icon: 'M7 8l6 6M4 14l6-6 2-2M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6' },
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

const reasonList = [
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

function ClicLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#accueil" aria-label="CLIC — accueil" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
      <img
        src="https://clic-connect-communicate.lovable.app/__l5e/assets-v1/b38f5804-1d92-4ca9-adc1-72fb04f46008/clic-logo.png"
        alt="CLIC — Corporate Language & International Communication"
        style={{ height: 36, width: 'auto', display: 'block' }}
      />
    </a>
  )
}

function BtnPrimary({ children, href, outline = false }: { children: React.ReactNode; href: string; outline?: boolean }) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '12px 22px',
        borderRadius: 6,
        fontSize: 14,
        fontWeight: 700,
        fontFamily: 'Inter, sans-serif',
        textDecoration: 'none',
        background: outline ? 'transparent' : COLORS.gold,
        color: outline ? '#FFFFFF' : COLORS.navy,
        border: outline ? '1px solid rgba(255,255,255,0.34)' : 'none',
        whiteSpace: 'nowrap',
        boxShadow: outline ? 'none' : '0 8px 18px rgba(245, 165, 24, 0.24)',
      }}
    >
      {children}
    </a>
  )
}

function BtnSecondary({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '11px 22px',
        borderRadius: 6,
        fontSize: 14,
        fontWeight: 700,
        fontFamily: 'Inter, sans-serif',
        textDecoration: 'none',
        background: 'transparent',
        color: COLORS.navy,
        border: '1px solid rgba(27,42,80,0.25)',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #E5E7EB' }}>
      <div className="container-clic" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, height: 72 }}>
        <ClicLogo />

        <nav aria-label="Navigation principale" style={{ display: 'flex', alignItems: 'center', gap: 28, flex: 1, justifyContent: 'center' }}>
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} style={{ color: '#3C4D6D', textDecoration: 'none', fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#test-de-niveau" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '10px 18px', borderRadius: 6, background: COLORS.gold, color: COLORS.navy, textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: 'Inter, sans-serif' }}>
            Évaluer mon niveau
          </a>
          <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '10px 18px', borderRadius: 6, border: '1px solid rgba(27,42,80,0.25)', background: 'transparent', color: COLORS.navy, textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: 'Inter, sans-serif' }}>
            Se connecter
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{ display: 'none', border: 'none', background: 'transparent', cursor: 'pointer', padding: 8 }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div style={{ borderTop: '1px solid #E5E7EB', padding: '10px 20px 18px', background: '#FFFFFF' }}>
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ display: 'block', textDecoration: 'none', color: '#374151', fontSize: 15, fontWeight: 600, padding: '10px 0', borderBottom: '1px solid #F3F4F6' }}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function HeroSection() {
  return (
    <section id="accueil" style={{ background: '#FFFFFF', paddingTop: 72, paddingBottom: 86 }}>
      <div className="container-clic" style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <span style={{ width: 4, height: 20, background: COLORS.turquoise, borderRadius: 2, display: 'block' }} />
            <span style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700, color: COLORS.turquoise, fontFamily: 'Inter, sans-serif' }}>
              Corporate Language &amp; International Communication
            </span>
          </div>

          <h1 style={{ margin: 0, fontSize: 'clamp(2.5rem, 4vw, 4rem)', lineHeight: 1.08, letterSpacing: '-0.04em', color: COLORS.navy, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800 }}>
            Communiquer avec confiance.<br />
            <span style={{ color: COLORS.turquoise }}>Évoluer avec impact.</span>
          </h1>

          <p style={{ margin: '24px 0 32px', maxWidth: 520, color: '#4B5563', fontSize: 17, lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>
            CLIC accompagne les professionnels et les organisations dans le développement de leurs compétences linguistiques et communicationnelles, pour réussir dans un <strong style={{ color: COLORS.navy }}>monde connecté</strong>.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <BtnPrimary href="#test-de-niveau">Évaluer mon niveau</BtnPrimary>
            <BtnSecondary href="#services">Découvrir nos services</BtnSecondary>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <img
            src="https://clic-connect-communicate.lovable.app/assets/hero-meeting-lxZTyf6j.jpg"
            alt="Formation en communication professionnelle avec des cadres à Dakar"
            style={{ width: '100%', height: 470, objectFit: 'cover', borderRadius: 10, display: 'block', boxShadow: '0 26px 48px rgba(27,42,80,0.12)' }}
          />
          <span style={{ position: 'absolute', top: -14, left: -12, width: 52, height: 52, border: `2px solid ${COLORS.gold}`, borderRight: 'none', borderBottom: 'none', borderRadius: 8 }} />
          <span style={{ position: 'absolute', right: -12, bottom: -12, width: 52, height: 52, border: `2px solid ${COLORS.turquoise}`, borderLeft: 'none', borderTop: 'none', borderRadius: 8 }} />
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
    <section style={{ background: '#FFFFFF', borderTop: '1px solid #F3F4F6', padding: '72px 0' }}>
      <div className="container-clic">
        <div style={{ maxWidth: 760, margin: '0 auto 48px', textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 'clamp(2rem, 2.6vw, 2.8rem)', lineHeight: 1.24, fontWeight: 700, color: COLORS.navy, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Des compétences linguistiques au service de vos <span style={{ color: COLORS.turquoise }}>ambitions professionnelles.</span>
          </h2>
          <p style={{ marginTop: 22, color: '#4B5563', fontSize: 16, lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>
            CLIC est un cabinet spécialisé dans la formation linguistique, la communication professionnelle et les services linguistiques. Notre mission : vous aider à communiquer efficacement et à atteindre vos objectifs dans un environnement international.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 30 }}>
          {items.map((item) => (
            <div key={item.title} style={{ borderTop: `3px solid ${COLORS.turquoise}`, paddingTop: 24 }}>
              <div style={{ width: 42, height: 42, borderRadius: 8, background: '#EDF3F8', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
              </div>
              <h3 style={{ margin: '0 0 9px', fontSize: 18, fontWeight: 700, color: COLORS.navy, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{item.title}</h3>
              <p style={{ margin: 0, color: '#4B5563', fontSize: 15, lineHeight: 1.65, fontFamily: 'Inter, sans-serif' }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" style={{ background: COLORS.surface, padding: '84px 0' }}>
      <div className="container-clic">
        <div style={{ maxWidth: 680, marginBottom: 42 }}>
          <p style={{ margin: '0 0 12px', color: COLORS.turquoise, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, fontSize: 12, fontFamily: 'Inter, sans-serif' }}>Nos services</p>
          <h2 style={{ margin: 0, fontSize: 'clamp(2rem, 2.8vw, 2.9rem)', lineHeight: 1.25, color: COLORS.navy, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
            Une offre structurée autour de vos usages professionnels.
          </h2>
          <p style={{ marginTop: 16, fontSize: 16, color: '#4B5563', lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>
            Formations, préparation aux examens, communication professionnelle et services linguistiques — pour les professionnels comme pour les entreprises.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 20 }}>
          {SERVICES.map((service) => (
            <article key={service.title} style={{ background: '#FFFFFF', borderRadius: 10, border: '1px solid #E5E7EB', padding: 24 }}>
              <div style={{ width: 44, height: 44, background: '#EDF3F8', borderRadius: 8, display: 'grid', placeItems: 'center', marginBottom: 18 }}>
                <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={service.icon} />
                </svg>
              </div>

              <div style={{ color: COLORS.turquoise, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontFamily: 'Inter, sans-serif' }}>{service.category}</div>
              <h3 style={{ margin: '0 0 12px', color: COLORS.navy, fontSize: 18, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.35 }}>{service.title}</h3>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {service.items.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                    <span style={{ width: 6, height: 6, background: COLORS.gold, borderRadius: '50%', marginTop: 7, flexShrink: 0 }} />
                    <span style={{ color: '#4B5563', fontSize: 13.5, lineHeight: 1.5, fontFamily: 'Inter, sans-serif' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 38 }}>
          <BtnSecondary href="#entreprises">Découvrir nos services</BtnSecondary>
        </div>
      </div>
    </section>
  )
}

function WhyClicSection() {
  return (
    <section id="pourquoi" style={{ background: '#1B2A50', color: '#FFFFFF', padding: '84px 0', position: 'relative', overflow: 'hidden' }}>
      <span style={{ position: 'absolute', width: 260, height: 260, right: '-36px', top: '-56px', borderRadius: '50%', border: '1px solid rgba(29,174,170,0.35)' }} />
      <div className="container-clic" style={{ position: 'relative' }}>
        <div style={{ maxWidth: 640, marginBottom: 48 }}>
          <p style={{ margin: 0, color: '#7BE7DD', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: 12, fontFamily: 'Inter, sans-serif' }}>Pourquoi CLIC</p>
          <h2 style={{ margin: '18px 0 16px', color: '#FFFFFF', fontSize: 'clamp(2rem, 2.8vw, 2.9rem)', lineHeight: 1.25, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
            Une exigence de méthode, au service de résultats professionnels.
          </h2>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.72)', fontSize: 16, lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
            Nous construisons chaque accompagnement autour d’un objectif clair, d’une pratique régulière et d’une mesure des progrès.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 28 }}>
          {WHYS.map((item) => (
            <div key={item.title} style={{ borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: 22 }}>
              <div style={{ width: 42, height: 42, background: 'rgba(29,174,170,0.14)', borderRadius: 8, display: 'grid', placeItems: 'center', marginBottom: 18 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
              </div>
              <h3 style={{ margin: '0 0 10px', color: '#FFFFFF', fontSize: 18, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{item.title}</h3>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: 14.5, lineHeight: 1.6, fontFamily: 'Inter, sans-serif' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ApproachSection() {
  return (
    <section style={{ background: '#F7F8FA', padding: '84px 0' }}>
      <div className="container-clic">
        <div style={{ maxWidth: 520, marginBottom: 48 }}>
          <p style={{ margin: 0, color: COLORS.turquoise, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, fontSize: 12, fontFamily: 'Inter, sans-serif' }}>Notre approche</p>
          <h2 style={{ margin: '14px 0 0', color: COLORS.navy, fontSize: 'clamp(2rem, 2.8vw, 2.8rem)', lineHeight: 1.25, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
            Une méthodologie en quatre étapes.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 26 }}>
            {STEPS.map((step) => (
              <div key={step.no}>
                <div style={{ color: '#D7E2EC', fontSize: 48, lineHeight: 1, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 10 }}>{step.no}</div>
                <div style={{ background: COLORS.gold, width: 28, height: 2, marginBottom: 12 }} />
                <h3 style={{ margin: '0 0 8px', color: COLORS.navy, fontSize: 18, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{step.title}</h3>
                <p style={{ margin: 0, color: '#4B5563', fontSize: 14.5, lineHeight: 1.65, fontFamily: 'Inter, sans-serif' }}>{step.descr}</p>
              </div>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <img
              src="https://clic-connect-communicate.lovable.app/assets/corporate-workshop-BObnZh9-.jpg"
              alt="Atelier de communication professionnelle"
              style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 10 }}
            />
            <span style={{ position: 'absolute', bottom: -12, left: -12, width: 50, height: 50, border: `2px solid ${COLORS.gold}`, borderTop: 'none', borderRight: 'none', borderRadius: 8 }} />
            <span style={{ position: 'absolute', top: -12, right: -12, width: 50, height: 50, border: `2px solid ${COLORS.turquoise}`, borderBottom: 'none', borderLeft: 'none', borderRadius: 8 }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function EntreprisesSection() {
  return (
    <section id="entreprises" style={{ background: '#FFFFFF', padding: '84px 0' }}>
      <div className="container-clic">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'center' }}>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=900&fit=crop&auto=format"
            alt="Atelier de communication professionnelle avec une équipe en entreprise"
            style={{ width: '100%', height: 500, objectFit: 'cover', borderRadius: 10 }}
          />

          <div style={{ background: '#1B2A50', borderRadius: 10, padding: '42px 42px 36px' }}>
            <p style={{ margin: 0, color: '#7BE7DD', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'Inter, sans-serif', fontSize: 12 }}>Entreprises</p>
            <h2 style={{ margin: '16px 0 28px', color: '#FFFFFF', fontSize: 'clamp(2rem, 2.8vw, 2.8rem)', lineHeight: 1.25, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
              Des solutions linguistiques pensées pour vos enjeux professionnels.
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px 18px' }}>
              {reasonList.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: 'rgba(255,255,255,0.8)', fontFamily: 'Inter, sans-serif', fontSize: 14.5, lineHeight: 1.5 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7BE7DD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}>
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 30 }}>
              <BtnPrimary href="#contact">Parler de votre besoin</BtnPrimary>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LevelTestSection() {
  return (
    <section id="test-de-niveau" style={{ background: '#F3F6F9', padding: '66px 0' }}>
      <div className="container-clic">
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 28, alignItems: 'center', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 12, padding: '24px 26px', boxShadow: '0 14px 34px rgba(27,42,80,0.06)' }}>
          <div style={{ width: 54, height: 54, borderRadius: '50%', background: COLORS.navy, display: 'grid', placeItems: 'center', color: COLORS.gold }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2v8m0 0l3-3m-3 3l-3-3M3 18a9 9 0 0 1 18 0" />
            </svg>
          </div>

          <div>
            <h2 style={{ margin: '0 0 10px', color: COLORS.navy, fontSize: 'clamp(2rem, 2.4vw, 2.4rem)', lineHeight: 1.25, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
              Vous connaissez votre objectif.<br />
              Connaissez-vous votre niveau ?
            </h2>
            <p style={{ margin: 0, color: '#4B5563', fontSize: 15, lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
              Le test de niveau vous permettra d’évaluer vos compétences linguistiques et d’identifier le parcours le plus adapté à vos objectifs.
            </p>
          </div>

          <BtnPrimary href="#contact">Évaluer mon niveau</BtnPrimary>
        </div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  return (
    <section id="a-propos" style={{ background: '#FFFFFF', padding: '84px 0' }}>
      <div className="container-clic">
        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1.2fr', gap: 52, alignItems: 'start' }}>
          <div>
            <h2 style={{ margin: '0 0 22px', fontSize: 'clamp(2rem, 2.8vw, 2.9rem)', lineHeight: 1.2, color: COLORS.navy, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
              Expertise. Expérience. Réseau. Résultats.
            </h2>
            <p style={{ margin: '0 0 18px', color: '#4B5563', fontSize: 16, lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>
              CLIC est une structure récente, portée par une équipe de professionnels expérimentés dans la formation linguistique et la communication internationale.
            </p>
            <p style={{ margin: 0, color: '#4B5563', fontSize: 16, lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>
              Nous nous appuyons sur un réseau de formateurs qualifiés et d’experts reconnus pour proposer des solutions fiables, actuelles et impactantes.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 20 }}>
            {EXPERTISE.map((item, idx) => (
              <div key={item.title} style={{ borderTop: '1px solid #E5E7EB', paddingTop: 18, paddingRight: idx % 2 === 0 ? 18 : 0 }}>
                <div style={{ width: 28, height: 3, background: COLORS.gold, marginBottom: 12 }} />
                <h3 style={{ margin: '0 0 8px', color: COLORS.navy, fontSize: 18, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{item.title}</h3>
                <p style={{ margin: 0, color: '#4B5563', fontSize: 14.5, lineHeight: 1.6, fontFamily: 'Inter, sans-serif' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCtaSection() {
  return (
    <section style={{ background: '#1B2A50', padding: '78px 0' }}>
      <div className="container-clic">
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 28, alignItems: 'end' }}>
          <h2 style={{ margin: 0, color: '#FFFFFF', fontSize: 'clamp(2rem, 3vw, 3rem)', lineHeight: 1.2, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}>
            Faisons de la communication un levier de réussite.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div>
              <p style={{ margin: '0 0 12px', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 11, fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>Professionnel</p>
              <a href="#test-de-niveau" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 16px', background: COLORS.gold, color: COLORS.navy, borderRadius: 6, textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700 }}>
                Évaluer mon niveau
              </a>
            </div>

            <div>
              <p style={{ margin: '0 0 12px', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 11, fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>Entreprise</p>
              <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 16px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.34)', background: 'transparent', color: '#FFFFFF', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700 }}>
                Parler à CLIC
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" style={{ background: '#1B2A50', color: 'rgba(255,255,255,0.7)', paddingTop: 56 }}>
      <div className="container-clic">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr', gap: 32, paddingBottom: 42 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', background: '#FFFFFF', borderRadius: 10, padding: '10px 12px', marginBottom: 18 }}>
              <img src="https://clic-connect-communicate.lovable.app/__l5e/assets-v1/b38f5804-1d92-4ca9-adc1-72fb04f46008/clic-logo.png" alt="CLIC" style={{ height: 32, width: 'auto', display: 'block' }} />
            </div>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.72)', fontSize: 14, lineHeight: 1.7, maxWidth: 290, fontFamily: 'Inter, sans-serif' }}>
              Nous aidons les professionnels et les organisations à communiquer efficacement et à atteindre leurs ambitions internationales.
            </p>

            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              {['LinkedIn', 'Facebook', 'Instagram'].map((label) => (
                <a key={label} href="#contact" aria-label={label} style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center', color: '#FFFFFF', textDecoration: 'none' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {label === 'LinkedIn' && <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-6.5a1.5 1.5 0 0 0-3 0V21h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>}
                    {label === 'Facebook' && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" />}
                    {label === 'Instagram' && <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.4A4 4 0 1 1 11.4 8 4 4 0 0 1 16 11.4Z" /><circle cx="17.5" cy="6.5" r="1" /></>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ margin: '0 0 16px', color: '#FFFFFF', fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Navigation</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {NAV_LINKS.map((item) => (
                <li key={item.href}><a href={item.href} style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 14 }}>{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 16px', color: '#FFFFFF', fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Accès</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Évaluer mon niveau', 'Espace apprenant', 'Se connecter'].map((item) => (
                <li key={item}><a href="#contact" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 14 }}>{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 16px', color: '#FFFFFF', fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Contact</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7BE7DD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.35z" />
                </svg>
                <a href="tel:+221774236209" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 14 }}>+221 77 423 62 09</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7BE7DD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" /><path d="m22 6-10 7L2 6" />
                </svg>
                <a href="mailto:cliclanguages@gmail.com" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 14 }}>cliclanguages@gmail.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7BE7DD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }}>
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6 }}>Yoff, Ouest Foire,<br />Villa n°94, Dakar</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '18px 0 26px', textAlign: 'center' }}>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif', fontSize: 13 }}>© CLIC — Corporate Language &amp; International Communication. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div>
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
