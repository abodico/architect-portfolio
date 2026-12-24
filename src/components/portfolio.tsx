import { ThemeToggle } from './theme-toggle'
import Image from 'next/image'
import Link from 'next/link'
import { sampleServices } from '@/content'
import type { Home, Media, Project } from '@/payload-types'

export function projectImage(image?: Media | number | null) {
  return typeof image === 'object' && image?.url
    ? { src: image.url, alt: image.alt }
    : null
}

function Brand({ name }: { name: string }) {
  return (
    <Link className="brand" href="/">
      <Image src="/loai-alashkar.svg" width={46} height={40} alt="" />
      <span>{name}</span>
    </Link>
  )
}

function Header({ name }: { name: string }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header frame">
        <Brand name={name} />
        <nav aria-label="Primary">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
          <ThemeToggle />
        </nav>
      </header>
    </>
  )
}

export function Homepage({ home, projects }: { home: Home; projects: Project[] }) {
  const services: NonNullable<Home['services']> = home.services?.length ? home.services : sampleServices
  const testimonials = home.testimonials?.filter(({ quote, name }) => quote?.trim() && name?.trim())
  const achievements = home.achievements?.filter(({ title }) => title?.trim()) ?? []
  const hero = projectImage(home.heroImage) ?? {
    src: '/projects/courtyard.webp',
    alt: 'Sunlit limestone courtyard with a mature olive tree',
  }

  return (
    <>
      <Header name={home.architectName} />
      <main className="frame" id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            {home.professionalTitle && <div className="role">{home.professionalTitle}</div>}
            <h1 id="hero-title">{home.heroTitle}</h1>
            <p>{home.heroDescription}</p>
            <a className="text-link" href="#work">View projects</a>
          </div>
          <div className="hero-photo">
            <Image {...hero} priority fill sizes="(max-width: 700px) 100vw, 56vw" />
          </div>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">{home.workTitle}</h2>
            {projects.some((project) => project.isDemo) && <p>Illustrative projects</p>}
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const cover = projectImage(project.cover)
              return (
                <article key={project.id}>
                  <Link className="project-card" href={'/projects/' + project.slug}>
                    {cover && (
                      <div className="card-photo">
                        <Image {...cover} fill sizes="(max-width: 700px) 100vw, 50vw" />
                      </div>
                    )}
                    <h3>{project.title}</h3>
                    <p className="project-meta">{project.category} <span aria-hidden="true">/</span> {project.location}</p>
                  </Link>
                </article>
              )
            })}
            {projects.length === 0 && <p>Projects will be added here.</p>}
          </div>
        </section>

        {home.showServices !== false && (
          <section className="section detail-section" id="services" aria-labelledby="services-title">
            <div className="section-heading">
              <h2 id="services-title">{home.servicesTitle || 'Services'}</h2>
              {!home.services?.length && <p>Suggested services</p>}
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service" key={service.id ?? index}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {testimonials && testimonials.length > 0 && (
          <section className="section detail-section" id="testimonials" aria-labelledby="testimonials-title">
            <div className="section-heading">
              <h2 id="testimonials-title">{home.testimonialsTitle || 'Client Testimonials'}</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map(({ id, quote, name, attribution }, index) => (
                <figure className="testimonial" key={id ?? index}>
                  <blockquote>{quote}</blockquote>
                  <figcaption>{name}{attribution && <span>{attribution}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section text-section" id="about" aria-labelledby="about-title">
          <p className="eyebrow">About</p>
          <div><h2 id="about-title">{home.aboutTitle}</h2><p>{home.aboutDescription}</p></div>
        </section>

        {achievements.length > 0 && (
          <section className="section detail-section" id="achievements" aria-labelledby="achievements-title">
            <div className="section-heading">
              <h2 id="achievements-title">{home.achievementsTitle || 'Achievements'}</h2>
            </div>
            <ul className="achievements-list">
              {achievements.map(({ id, title, category, organization, year, description }, index) => (
                <li key={id ?? index}>
                  <p className="project-meta">{[category, year].filter(Boolean).join(' · ')}</p>
                  <div>
                    <h3>{title}</h3>
                    {organization && <p className="achievement-organization">{organization}</p>}
                    {description && <p className="achievement-description">{description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="section text-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">Contact</p>
          <div>
            <h2 id="contact-title">{home.contactTitle}</h2>
            <address className="contact-details">
              {home.contactEmail && <a href={'mailto:' + home.contactEmail}>{home.contactEmail}</a>}
              {home.contactPhone && <a href={'tel:' + home.contactPhone.replace(/[^+0-9]/g, '')}>{home.contactPhone}</a>}
              {home.contactLocation && <span>{home.contactLocation}</span>}
            </address>
          </div>
        </section>
      </main>
      <footer className="site-footer frame"><Brand name={home.architectName} /></footer>
    </>
  )
}

export function ProjectPage({ project, architectName }: { project: Project; architectName: string }) {
  const cover = projectImage(project.cover)
  return (
    <>
      <Header name={architectName} />
      <main className="frame project-page" id="main-content" tabIndex={-1}>
        <Link className="text-link" href="/#work">Back to work</Link>
        <div className="project-heading">
          <p className="project-meta">{project.category} <span aria-hidden="true">/</span> {project.location}</p>
          <h1>{project.title}</h1>
          {project.isDemo && <p className="demo-caption">Illustrative project</p>}
        </div>
        {cover && <div className="project-cover"><Image {...cover} priority fill sizes="100vw" /></div>}
        <div className="project-description">
          {project.role && <p className="eyebrow">Role · {project.role}</p>}
          <p>{project.description}</p>
        </div>
        <div className="project-grid">
          {project.gallery?.map((item, index) => {
            const image = projectImage(item.image)
            return image && (
              <div className="card-photo" key={item.id ?? index}>
                <Image {...image} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
            )
          })}
        </div>
      </main>
    </>
  )
}
