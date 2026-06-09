import { brandDNA } from '../config/brand-dna';

export function TopBar() {
  const { hours, contact, copy } = brandDNA;
  return (
    <div className="bg-primary text-white text-sm">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-2">
        {hours.emergencyBadge && (
          <span className="hidden md:inline-flex items-center gap-2 font-semibold text-accent">
            <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
            {hours.emergencyBadge}
          </span>
        )}
        <a href={contact.phoneTelLink} className="font-bold text-white hover:text-accent transition-colors">
          {contact.phone}
        </a>
        <div className="hidden md:flex items-center gap-4">
          {hours.display?.map((h, i) => (
            <span key={i}>{h.label}: {h.value}</span>
          ))}
          {copy.topBar?.cta && (
            <span className="text-accent font-semibold">{copy.topBar.cta}</span>
          )}
        </div>
      </div>
    </div>
  );
}
