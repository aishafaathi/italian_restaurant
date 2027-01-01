"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

type Category = "all" | "starters" | "pasta" | "pizza" | "desserts" | "drinks";

interface MenuItem {
  id: string;
  slug: string;
  category: Exclude<Category, "all">;
  image: string;
  alt: string;
  tag?: string | null;
  title: string;
  description: string;
  price: number;
}

const FILTERS: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "starters", label: "Starters" },
  { key: "pasta", label: "Pasta" },
  { key: "pizza", label: "Pizza" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMenu() {
      try {
        setIsLoading(true);
        setLoadError(null);
        const response = await fetch("/api/menu");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to load menu.");
        }
        if (!cancelled) {
          setItems(data.items ?? []);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load menu right now."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadMenu();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <>
      <Navbar variant="subpage" />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="animate-entrance text-center max-w-2xl mx-auto mb-12">
          <p className="font-label text-label-sm uppercase text-light-secondary dark:text-dark-secondary mb-3">
            SEASONAL SELECTIONS
          </p>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-4">
            Our <em className="italic text-light-primary dark:text-dark-primary">Menu.</em>
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Authentic Italian flavours, carefully crafted with seasonal
            ingredients and amore.
          </p>
        </div>

        {/* Category Filters */}
        <div className="animate-entrance entrance-delay-1 flex flex-wrap items-center justify-center gap-3 mb-14">
          {FILTERS.map((filter) => {
            const isActive = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveCategory(filter.key)}
                className={`px-5 py-2.5 font-label text-label-md uppercase border transition-colors duration-button-hover cursor-pointer focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed ${
                  isActive
                    ? "bg-light-primary text-light-on-primary border-light-primary enabled:hover:bg-light-primary-hover enabled:hover:border-light-primary-hover enabled:active:bg-[#4F251E] dark:bg-dark-primary dark:text-dark-on-primary dark:border-dark-primary dark:enabled:hover:bg-dark-primary-hover dark:enabled:hover:border-dark-primary-hover dark:enabled:active:bg-[#E2C2A8]"
                    : "bg-transparent text-light-on-surface dark:text-dark-on-surface border-light-outline/20 dark:border-dark-outline/25 enabled:hover:border-light-primary enabled:hover:text-light-primary enabled:active:bg-light-surface-container-high dark:enabled:hover:border-dark-primary dark:enabled:hover:text-dark-primary dark:enabled:active:bg-dark-surface-container-high"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {isLoading ? (
          <div
            aria-busy="true"
            aria-label="Loading menu items"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 animate-pulse"
          >
            {[1, 2, 3, 4, 5, 6].map((card) => (
              <div
                key={card}
                className="bg-light-surface-container dark:bg-dark-surface-container"
              >
                <div className="h-64 w-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                <div className="p-6 flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-2/3 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                    <div className="h-3 w-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70" />
                  </div>
                  <div className="h-5 w-12 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div
            role="alert"
            className="bg-light-surface-container dark:bg-dark-surface-container p-12 text-center border border-light-outline/10 dark:border-dark-outline/15 mb-16"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-2">
              We couldn&apos;t load the menu.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-6">
              {loadError}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-6 py-3 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-light-surface-container dark:bg-dark-surface-container p-12 text-center border border-light-outline/10 dark:border-dark-outline/15 mb-16">
            <p aria-hidden="true" className="text-3xl mb-4 text-light-primary dark:text-dark-primary">
              🍽
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-2">
              No dishes in this category yet.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mb-6">
              Our kitchen is updating this selection. Explore the rest of our seasonal menu in the meantime.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-6 py-3 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover cursor-pointer"
            >
              View All Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredItems.map((item) => (
              <article
                key={item.title}
                className="group bg-light-surface-container dark:bg-dark-surface-container animate-menu-reveal transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-image-zoom group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-light-surface/90 dark:bg-dark-surface/90 text-light-on-surface dark:text-dark-on-surface px-3 py-1 font-label text-label-sm uppercase">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mb-2">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-title text-title-md text-light-primary dark:text-dark-primary shrink-0">
                    ₹{item.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="text-center border-t border-light-outline/10 dark:border-dark-outline/15 pt-12">
          <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant mb-6">
            PREPARED FRESH · SERVED WITH AMORE
          </p>
          <Link
            href="/reservation"
            className="group inline-flex items-center gap-2 bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-7 py-4 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
          >
            <span>Book a Table</span>
            <span className="transition-transform duration-button-hover group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
