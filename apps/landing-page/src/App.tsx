import { useEffect, useRef, useState } from "react"

type MenuItem = {
  label: string
  href: string
}

type DropdownProps = {
  label: string
  items: MenuItem[]
}

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h5.25A3.75 3.75 0 0 1 14 6.75v.5A3.75 3.75 0 0 1 10.25 11H5V3Z" />
      <path d="M5 11h5.25A3.75 3.75 0 0 1 14 14.75v.5A3.75 3.75 0 0 1 10.25 19H5v-8Z" />
      <path d="M14 6.75A3.75 3.75 0 0 1 17.75 3H19v8h-5v-4.25Z" />
      <path d="M14 14.75A3.75 3.75 0 0 1 17.75 11H19v8h-5v-4.25Z" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="m2.5 4.25 3.5 3.5 3.5-3.5" />
    </svg>
  )
}

function Dropdown({ label, items }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function closeOnOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", closeOnOutside)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("mousedown", closeOnOutside)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [])

  return (
    <div className="dropdown" ref={rootRef}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Chevron />
      </button>
      {open && (
        <div className="dropdown-menu">
          {items.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const services = [
    { label: "Strategic advisory", href: "#services" },
    { label: "Financial analysis", href: "#services" },
    { label: "Regulatory compliance", href: "#services" },
    { label: "Operational review", href: "#services" },
  ]
  const expertise = [
    { label: "Transformation", href: "#services" },
    { label: "Risk management", href: "#services" },
    { label: "Governance", href: "#services" },
  ]
  const insights = [
    { label: "Quarterly briefing", href: "#newsletter" },
    { label: "Case studies", href: "#services" },
    { label: "Events", href: "#newsletter" },
  ]
  const firm = [
    { label: "About", href: "#footer" },
    { label: "Careers", href: "#footer" },
    { label: "Contact", href: "#footer" },
  ]

  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Guidance home">
        <BrandMark />
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Dropdown label="Services" items={services} />
        <Dropdown label="Expertise" items={expertise} />
        <Dropdown label="Insights" items={insights} />
        <a href="#services">Clients</a>
        <Dropdown label="About" items={firm} />
        <a href="#footer">Careers</a>
        <a href="#footer">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="button button-outline" href="#footer">
          Sign in
        </a>
        <a className="button button-primary" href="#newsletter">
          Register
        </a>
      </div>
      <button
        className="mobile-toggle"
        type="button"
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {["Services", "Expertise", "Insights", "Clients", "About", "Careers", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={item === "Clients" ? "#services" : "#footer"}
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            )
          )}
          <a href="#footer" onClick={() => setMobileOpen(false)}>
            Sign in
          </a>
          <a href="#newsletter" onClick={() => setMobileOpen(false)}>
            Register
          </a>
        </nav>
      )}
    </header>
  )
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10.5v6M12 7.5h.01" />
    </svg>
  )
}

const services = [
  {
    title: "Strategic Advisory",
    body:
      "Independent counsel that assists leadership teams in defining priorities and allocating resources with confidence.",
  },
  {
    title: "Financial Analysis",
    body:
      "Comprehensive assessments of performance, risk and opportunity, presented clearly and supported by evidence.",
  },
  {
    title: "Regulatory Compliance",
    body:
      "Authoritative guidance on applicable legislation and standards, ensuring obligations are met fully and on time.",
  },
  {
    title: "Operational Review",
    body:
      "A systematic evaluation of processes and structures that identifies measured improvements to efficiency.",
  },
]

function ServiceCard({ title, body }: (typeof services)[number]) {
  return (
    <article className="service-card">
      <InfoIcon />
      <h3>{title}</h3>
      <p>{body}</p>
      <a href="#newsletter">
        Learn more <span aria-hidden="true">→</span>
      </a>
    </article>
  )
}

function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="newsletter" id="newsletter">
      <h2>{submitted ? "Thank you for subscribing." : "Receive our quarterly briefing"}</h2>
      <p>
        {submitted
          ? "You’ll hear from us when the next briefing is ready."
          : "Subscribe to receive considered analysis and firm announcements. You may unsubscribe at any time."}
      </p>
      {!submitted && (
        <form onSubmit={submit}>
          <label htmlFor="email">Email address</label>
          <div>
            <input id="email" type="email" required placeholder="name@organisation.com" />
            <button type="submit">Subscribe</button>
          </div>
        </form>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer id="footer">
      <div className="footer-brand">
        <a className="brand" href="#" aria-label="Guidance home">
          <BrandMark />
        </a>
        <div className="socials" aria-label="Social links">
          <a href="#footer" aria-label="X">X</a>
          <a href="#footer" aria-label="Instagram">◎</a>
          <a href="#footer" aria-label="YouTube">▶</a>
          <a href="#footer" aria-label="LinkedIn">in</a>
        </div>
      </div>
      <div>
        <h2>Services</h2>
        <a href="#services">Strategic advisory</a>
        <a href="#services">Financial analysis</a>
        <a href="#services">Regulatory compliance</a>
        <a href="#services">Operational review</a>
        <a href="#services">Risk management</a>
        <a href="#services">Transformation</a>
      </div>
      <div>
        <h2>Firm</h2>
        <a href="#footer">About us</a>
        <a href="#footer">Leadership</a>
        <a href="#footer">Our approach</a>
        <a href="#footer">Locations</a>
        <a href="#footer">Corporate responsibility</a>
        <a href="#footer">News</a>
        <a href="#footer">Contact</a>
      </div>
      <div>
        <h2>Resources</h2>
        <a href="#newsletter">Insights</a>
        <a href="#newsletter">Publications</a>
        <a href="#services">Case studies</a>
        <a href="#newsletter">Events</a>
        <a href="#footer">Client portal</a>
        <a href="#footer">Privacy</a>
        <a href="#footer">Terms of use</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <h1>Counsel you can rely upon</h1>
          <p>Rigorous analysis and dependable guidance for organisations in transition.</p>
        </section>
        <section className="services" id="services">
          <div className="services-intro">
            <h2>Our services</h2>
            <p>
              Each engagement is conducted with discretion, precision and an unwavering commitment
              to quality.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </section>
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
