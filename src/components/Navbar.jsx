import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brandDNA } from '../config/brand-dna';

const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Areas', to: '/service-areas' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { company, copy, contact } = brandDNA;
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-card" aria-label="Main navigation">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-heading font-bold text-primary-dark">
          {company.name}
        </Link>
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-ink">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-accent transition-colors">{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-3">
          <a href={contact.phoneTelLink} className="text-sm font-semibold text-primary hover:text-accent transition-colors">
            {contact.phone}
          </a>
          <Link to="/contact" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-card hover:bg-accent-dark transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
            {copy.buttonText}
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-ink" aria-expanded={open} aria-label="Toggle menu">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-dim px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-3">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={() => setOpen(false)} className="block py-2 text-ink font-medium">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-3 block w-full rounded-lg bg-accent px-5 py-3 text-center text-sm font-bold text-white">
            {copy.buttonText}
          </Link>
        </div>
      )}
    </nav>
  );
}
