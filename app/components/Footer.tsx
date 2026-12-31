import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-light-footer-bg text-light-on-footer-bg dark:bg-dark-footer-bg dark:text-dark-on-footer-bg transition-colors duration-theme-switch">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-cream-ivory/15">
          <div>
            <Link
              href="/dining"
              className="font-headline text-headline-md text-light-on-footer-bg dark:text-dark-on-footer-bg transition-colors duration-button-hover hover:text-gold-soft active:text-gold-rose focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream-ivory"
            >
              CASA <span className="text-gold-rose">ITALIA.</span>
            </Link>
            <p className="mt-3 font-body text-body-md text-cream-ivory/75">
              Authentic flavours. Timeless traditions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-label text-label-sm uppercase text-cream-ivory/70">
            <span>ITALIAN SOUL</span>
            <span>MADE WITH AMORE ♡</span>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-cream-ivory/60">
          <p>© 2026 Casa Italia. All rights reserved.</p>
          <p>TIMELESS TASTE · ITALIAN HERITAGE</p>
        </div>
      </div>
    </footer>
  );
}
