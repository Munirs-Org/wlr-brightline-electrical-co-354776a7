import Link from 'next/link';
import { siteConfig } from '../../site-config';

const columns = [
  { title: 'Service Areas', links: [
    ['All Service Areas', '/service-areas'],
    ['Austin, TX', '/contact?area=austin'],
    ['Round Rock, TX', '/contact?area=round-rock'],
    ['Cedar Park, TX', '/contact?area=cedar-park'],
    ['Georgetown, TX', '/contact?area=georgetown'],
  ] },
  { title: 'Company', links: [['Home', '/'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']] },
  { title: 'Explore', links: [['Services', '/electrical-services'], ['Emergency Repair', '/emergency-electrical-repair']] },
];

const linkStyle = 'inline-flex min-h-11 items-center rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]';

export default function SiteFooter({ className = '' }: { theme?: string; variant?: string; className?: string } = {}) {
  const { contact } = siteConfig.footer;
  const phone = contact?.phone || '(512) 555-0194';
  const email = contact?.email || 'hello@brightlineelectricaltx.com';
  const address = contact?.address || '2840 South Congress Avenue, Unit 104, Austin, TX 78704';
  const areas = contact?.serviceAreas;
  const serviceAreas = (Array.isArray(areas) ? areas.join('; ') : areas) || 'Austin, TX; Round Rock, TX; Cedar Park, TX; Georgetown, TX; Pflugerville, TX';

  return (
    <footer className={`border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 border-b border-[var(--color-border)] py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <div>
            <h2 className="mb-4 text-xl font-bold tracking-tight">Tell us what electrical work you need</h2>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <button type="button" data-open-quote data-track-label="footer_schedule_estimate" className="min-h-11 rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">Schedule Free Estimate</button>
              <a href={`mailto:${email}`} className={`${linkStyle} break-all text-sm`}>{email}</a>
            </div>
          </div>
          <div className="text-[var(--color-foreground)]/80">
            <Link href="/" aria-label="Brightline Electrical Co." data-track-label="logo" className={linkStyle}>
              <img src="/assets/brand/logo.png" alt="Brightline Electrical Co." loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
              <span className="sr-only">Brightline Electrical Co.</span>
            </Link>
            {siteConfig.footer.tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.footer.tagline}</p> : null}
          </div>
        </div>
        <div className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <address className="space-y-2 text-sm leading-relaxed not-italic text-[var(--color-foreground)]/80">
            <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} data-track-label="phone_call" className={linkStyle}>{phone}</a>
            <p>{address}</p>
            {contact?.hours && <p>{contact.hours}</p>}
            <p>{serviceAreas}</p>
          </address>
          <nav aria-label="Footer" className="grid gap-6 md:grid-cols-3">
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h2 className="mb-2 text-sm font-bold tracking-wide">{title}</h2>
                <ul className="text-sm text-[var(--color-foreground)]/80">
                  {links.map(([label, href]) => (
                    <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="border-t border-[var(--color-border)] py-5 text-xs text-[var(--color-foreground)]/80">
          <p>© 2026 Brightline Electrical Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
