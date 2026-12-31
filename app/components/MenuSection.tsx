"use client";

import { useState } from "react";

interface MenuItem {
  category: "starters" | "pasta" | "pizza" | "desserts" | "drinks";
  image: string;
  alt: string;
  tag?: string;
  title: string;
  description: string;
  price: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    category: "starters",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800",
    alt: "Bruschetta",
    tag: "VEGETARIAN",
    title: "Classic Bruschetta",
    description: "Toasted bread, fresh tomatoes, basil and olive oil.",
    price: "₹320",
  },
  {
    category: "starters",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    alt: "Italian salad",
    tag: "FRESH",
    title: "Italian Garden Salad",
    description: "Fresh greens, cherry tomatoes and house dressing.",
    price: "₹380",
  },
  {
    category: "pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
    alt: "Truffle pasta",
    tag: "CHEF'S SPECIAL",
    title: "Truffle Pasta",
    description: "Fresh pasta, parmesan and black truffle.",
    price: "₹650",
  },
  {
    category: "pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
    alt: "Creamy Italian pasta",
    tag: "POPULAR",
    title: "Creamy Alfredo",
    description: "Silky cream sauce, parmesan and fresh herbs.",
    price: "₹550",
  },
  {
    category: "pizza",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800",
    alt: "Margherita pizza",
    tag: "VEGETARIAN",
    title: "Margherita Pizza",
    description: "San Marzano tomato, mozzarella and basil.",
    price: "₹550",
  },
  {
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    alt: "Italian pizza",
    title: "Four Cheese Pizza",
    description: "A rich blend of four Italian cheeses.",
    price: "₹620",
  },
  {
    category: "desserts",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
    alt: "Italian dessert",
    tag: "HOUSE FAVOURITE",
    title: "Classic Tiramisu",
    description: "Espresso, mascarpone and delicate cocoa.",
    price: "₹350",
  },
  {
    category: "desserts",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
    alt: "Italian ice cream",
    title: "Italian Gelato",
    description: "Rich, creamy and freshly prepared.",
    price: "₹280",
  },
  {
    category: "drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800",
    alt: "Fresh Italian drink",
    title: "Fresh Citrus Cooler",
    description: "Fresh citrus, mint and sparkling water.",
    price: "₹220",
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "starters", label: "Starters" },
  { key: "pasta", label: "Pasta" },
  { key: "pizza", label: "Pizza" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
] as const;

export function MenuSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <p className="eyebrow">A LITTLE TASTE OF ITALY</p>
        <h2>
          Discover our <em>menu.</em>
        </h2>
        <p>Authentic flavours, carefully crafted with amore.</p>
      </div>

      <div className="menu-filters">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={`filter-btn${selectedFilter === filter.key ? " active" : ""}`}
            data-filter={filter.key}
            onClick={() => setSelectedFilter(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {MENU_ITEMS.map((item) => {
          const isVisible =
            selectedFilter === "all" || item.category === selectedFilter;
          return (
            <article
              key={item.title}
              className={`menu-card${isVisible ? "" : " hidden"}`}
              data-category={item.category}
              style={
                isVisible
                  ? { animation: "menuReveal .45s ease both" }
                  : undefined
              }
            >
              <div className="menu-image">
                <img src={item.image} alt={item.alt} />
                {item.tag && <span className="dish-tag">{item.tag}</span>}
              </div>
              <div className="menu-info">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span>{item.price}</span>
              </div>
            </article>
          );
        })}
      </div>

      <p className="menu-note">PREPARED FRESH · SERVED WITH AMORE</p>
    </section>
  );
}
