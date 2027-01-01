import Link from "next/link";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar variant="subpage" />

      <main className="min-h-[65vh] max-w-2xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center">
        <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-4">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-4">
          This table doesn&apos;t exist.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mb-10 max-w-md">
          The page you&apos;re looking for may have moved or been removed. Let&apos;s bring you back to Casa Italia.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dining"
            className="bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-7 py-3.5 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            Back to Home ↗
          </Link>
          <Link
            href="/menu"
            className="px-7 py-3.5 border border-light-outline/30 dark:border-dark-outline/30 font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors duration-button-hover hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            View Our Menu
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
