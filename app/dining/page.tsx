import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { ScrollReveal } from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Dining Experience",
  description:
    "Explore Casa Italia's authentic Italian dining room, seasonal highlights, and signature dishes.",
};

const FEATURED_DISHES = [
  {
    image: "/images/dining/image_3.png",
    alt: "Truffle Pasta",
    tag: "CHEF'S SPECIAL",
    title: "Truffle Pasta",
    description: "Fresh handmade pasta, aged parmesan and black truffle.",
    price: "₹650",
  },
  {
    image: "/images/dining/image_4.png",
    alt: "Margherita Pizza",
    tag: "VEGETARIAN",
    title: "Margherita Pizza",
    description: "San Marzano tomato, fior di latte mozzarella and fresh basil.",
    price: "₹550",
  },
  {
    image: "/images/menu/image_6.png",
    alt: "Classic Tiramisu",
    tag: "HOUSE FAVOURITE",
    title: "Classic Tiramisu",
    description: "Espresso-soaked savoiardi, mascarpone cream and cocoa.",
    price: "₹350",
  },
];

export default function DiningPage() {
  return (
    <>
      <Navbar variant="dining" />

      <main>
        {/* HERO */}
        <section
          id="home"
          className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-6 reveal">
            <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-4">
              AUTHENTIC ITALIAN EXPERIENCE
            </p>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface mb-6">
              A taste of Italy,
              <br />
              <em className="italic text-light-primary dark:text-dark-primary">
                made with amore.
              </em>
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-lg mb-8">
              Experience the beauty of authentic Italian cuisine, where timeless
              traditions meet modern elegance. Every dish tells a story.
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-10">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-6 py-4 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
              >
                <span>Explore Our Menu</span>
                <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>

              <a
                href="#story"
                className="bg-transparent text-light-on-surface dark:text-dark-on-surface border-b border-light-secondary dark:border-dark-secondary pb-1.5 font-label text-label-md transition-colors duration-button-hover hover:text-light-primary hover:border-light-primary active:text-light-primary-hover active:border-light-primary-hover dark:hover:text-dark-primary dark:hover:border-dark-primary dark:active:text-dark-secondary-light dark:active:border-dark-secondary-light focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
              >
                Discover Our Story
              </a>
            </div>

            <div className="flex items-center gap-3 font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="text-light-primary dark:text-dark-primary">
                ✳
              </span>
              <span>MADE WITH LOVE. SERVED WITH PASSION.</span>
            </div>
          </div>

          <div className="lg:col-span-6 reveal">
            <div className="relative overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
              <div className="relative w-full h-[440px] md:h-[540px]">
                <Image
                  src="/images/dining/image_1.png"
                  alt="Fresh Italian pasta"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-image-zoom hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4 border-t border-light-outline/10 dark:border-dark-outline/15 font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>01 / 03</span>
                <span>THE ART OF ITALIAN DINING</span>
              </div>
            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section
          id="story"
          className="bg-light-surface-container dark:bg-dark-surface-container py-20 md:py-28 transition-colors duration-theme-switch"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 reveal">
              <div className="relative w-full h-[400px] md:h-[480px] overflow-hidden">
                <Image
                  src="/images/dining/image_2.png"
                  alt="Elegant Italian bruschetta served at Casa Italia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 reveal">
              <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-4">
                BENVENUTI A CASA ITALIA
              </p>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-6">
                More than food.
                <br />
                <em className="italic text-light-primary dark:text-dark-primary">
                  It&apos;s a feeling.
                </em>
              </h2>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mb-8">
                Inspired by the heart of Italy, Casa Italia brings together
                authentic recipes, fresh ingredients and the warmth of
                traditional Italian hospitality.
              </p>

              <Link
                href="/menu"
                className="bg-transparent text-light-on-surface dark:text-dark-on-surface border-b border-light-secondary dark:border-dark-secondary pb-1.5 font-label text-label-md transition-colors duration-button-hover hover:text-light-primary hover:border-light-primary active:text-light-primary-hover active:border-light-primary-hover dark:hover:text-dark-primary dark:hover:border-dark-primary dark:active:text-dark-secondary-light dark:active:border-dark-secondary-light focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
              >
                DISCOVER OUR MENU ↗
              </Link>
            </div>
          </div>
        </section>

        {/* MENU PREVIEW */}
        <section
          id="menu"
          className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28"
        >
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-3">
              A LITTLE TASTE OF ITALY
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-4">
              Discover our <em className="italic">menu.</em>
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Authentic flavours, carefully crafted with amore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {FEATURED_DISHES.map((dish) => (
              <article
                key={dish.title}
                className="group bg-light-surface-container dark:bg-dark-surface-container transition-all duration-300 hover:-translate-y-1 hover:shadow-md reveal"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-image-zoom group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-light-surface/90 dark:bg-dark-surface/90 text-light-on-surface dark:text-dark-on-surface px-3 py-1 font-label text-label-sm uppercase">
                    {dish.tag}
                  </span>
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mb-2">
                      {dish.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {dish.description}
                    </p>
                  </div>
                  <span className="font-title text-title-md text-light-primary dark:text-dark-primary shrink-0">
                    {dish.price}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 bg-transparent text-light-on-surface dark:text-dark-on-surface border-b border-light-secondary dark:border-dark-secondary pb-1.5 font-label text-label-md transition-colors duration-button-hover hover:text-light-primary hover:border-light-primary active:text-light-primary-hover active:border-light-primary-hover dark:hover:text-dark-primary dark:hover:border-dark-primary dark:active:text-dark-secondary-light dark:active:border-dark-secondary-light focus:outline-2 focus:outline-offset-4 focus:outline-light-primary dark:focus:outline-dark-secondary"
            >
              <span>View Full Seasonal Menu</span>
              <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="gallery"
          className="relative py-28 md:py-36 bg-espresso-deep text-cream-ivory overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{
              backgroundImage: 'url("/images/dining/image_2.png")',
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto px-6 text-center reveal">
            <p className="font-label text-label-sm uppercase text-gold-soft mb-4">
              THE CASA ITALIA EXPERIENCE
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-cream-ivory mb-6">
              Gather around.
              <br />
              <em className="italic text-gold-soft">Stay a little longer.</em>
            </h2>
            <p className="font-body text-body-lg text-cream-ivory/85 mb-10">
              Beautiful moments, authentic flavours and unforgettable evenings.
              Welcome to our table.
            </p>
            <Link
              href="/reservation"
              className="group inline-flex items-center gap-2 bg-cream-ivory text-espresso-deep rounded-none px-6 py-4 font-label text-label-md transition-colors duration-button-hover hover:bg-dark-secondary hover:text-dark-on-secondary active:bg-gold-soft active:text-espresso-deep focus:outline-2 focus:outline-offset-4 focus:outline-cream-ivory"
            >
              <span>Reserve Your Table</span>
              <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </section>

        {/* RESERVATION CTA */}
        <section className="max-w-3xl mx-auto px-6 py-24 text-center reveal">
          <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-4">
            YOUR TABLE IS WAITING
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-6">
            Let&apos;s make it <em className="italic">special.</em>
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mb-10">
            Good food deserves good company. Join us for an unforgettable
            experience.
          </p>
          <Link
            href="/reservation"
            className="group inline-flex items-center gap-2 bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-6 py-4 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            <span>Make a Reservation</span>
            <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </section>
      </main>

      <Footer />
      <ScrollReveal />
    </>
  );
}
