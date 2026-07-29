type IconProps = { className?: string };

export function FacebookIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.75l.41-3.2H13.5V7.76c0-.93.26-1.56 1.59-1.56h1.7V3.34a22.8 22.8 0 0 0-2.47-.13c-2.45 0-4.13 1.5-4.13 4.25V9.8H7.42V13h2.77v8h3.31Z" /></svg>;
}

export function InstagramIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
}

export function TikTokIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.7 3c.33 2.08 1.5 3.33 3.55 3.47v2.96a7.3 7.3 0 0 1-3.52-.93v6.1a6.1 6.1 0 1 1-5.25-6.04v3.1a3.1 3.1 0 1 0 2.17 2.95V3h3.05Z"/></svg>;
}
