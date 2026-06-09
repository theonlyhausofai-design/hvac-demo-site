import { Link } from 'react-router-dom';
import { brandDNA } from '../config/brand-dna';

export function Footer() {
  const { company, contact, hours, services, copy, social } = brandDNA;
  return (
    <footer className="bg-ink text-white" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-heading text-lg font-bold">{company.name}</p>
            <p className="mt-2 text-sm text-silver">{company.description}</p>
          </div>
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-accent">Quick Links</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li><Link to="/" className="text-silver hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-silver hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-silver hover:text-white transition-colors">About</Link></li>
              <li><Link to="/reviews" className="text-silver hover:text-white transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="text-silver hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-accent">Services</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {services.slice(0, 5).map((svc, i) => (
                <li key={i}><Link to={`/services#${svc.slug}`} className="text-silver hover:text-white transition-colors">{svc.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-accent">Contact</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-silver">
              <li><a href={contact.phoneTelLink} className="hover:text-white transition-colors">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">{contact.email}</a></li>
              <li>{contact.phone && company.serviceRegion}</li>
              {hours.display?.map((h, i) => <li key={i}>{h.label}: {h.value}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-silver">
          <span>{copy.copyright}</span>
          {copy.footerCta && <span>{copy.footerCta}</span>}
        </div>
      </div>
    </footer>
  );
}
