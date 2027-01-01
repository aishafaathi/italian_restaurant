import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const INITIAL_MENU_ITEMS = [
  {
    slug: "classic-bruschetta",
    category: "starters",
    image: "/images/dining/image_2.png",
    alt: "Classic Bruschetta",
    tag: "VEGETARIAN",
    title: "Classic Bruschetta",
    description: "Toasted bread, fresh tomatoes, basil and extra virgin olive oil.",
    price: 320,
    featured: false,
  },
  {
    slug: "italian-garden-salad",
    category: "starters",
    image: "/images/menu/image_1.png",
    alt: "Italian Garden Salad",
    tag: "FRESH",
    title: "Italian Garden Salad",
    description: "Crisp greens, cherry tomatoes, olives and house vinaigrette.",
    price: 380,
    featured: false,
  },
  {
    slug: "truffle-pasta",
    category: "pasta",
    image: "/images/menu/image_2.png",
    alt: "Truffle Pasta",
    tag: "CHEF'S SPECIAL",
    title: "Truffle Pasta",
    description: "Fresh handmade pasta, aged parmesan and black truffle.",
    price: 650,
    featured: true,
  },
  {
    slug: "creamy-alfredo",
    category: "pasta",
    image: "/images/menu/image_3.png",
    alt: "Creamy Alfredo",
    tag: "POPULAR",
    title: "Creamy Alfredo",
    description: "Silky parmesan cream sauce, roasted garlic and fresh herbs.",
    price: 550,
    featured: false,
  },
  {
    slug: "margherita-pizza",
    category: "pizza",
    image: "/images/menu/image_4.png",
    alt: "Margherita Pizza",
    tag: "VEGETARIAN",
    title: "Margherita Pizza",
    description: "San Marzano tomato, fior di latte mozzarella and basil.",
    price: 550,
    featured: true,
  },
  {
    slug: "four-cheese-pizza",
    category: "pizza",
    image: "/images/menu/image_5.png",
    alt: "Four Cheese Pizza",
    tag: null,
    title: "Four Cheese Pizza",
    description: "A rich wood-fired blend of four classic Italian cheeses.",
    price: 620,
    featured: false,
  },
  {
    slug: "classic-tiramisu",
    category: "desserts",
    image: "/images/menu/image_6.png",
    alt: "Classic Tiramisu",
    tag: "HOUSE FAVOURITE",
    title: "Classic Tiramisu",
    description: "Espresso-soaked savoiardi, mascarpone and delicate cocoa.",
    price: 350,
    featured: true,
  },
  {
    slug: "italian-gelato",
    category: "desserts",
    image: "/images/menu/image_7.png",
    alt: "Italian Gelato",
    tag: null,
    title: "Italian Gelato",
    description: "Rich, creamy and freshly churned in-house daily.",
    price: 280,
    featured: false,
  },
  {
    slug: "fresh-citrus-cooler",
    category: "drinks",
    image: "/images/menu/image_8.png",
    alt: "Fresh Citrus Cooler",
    tag: null,
    title: "Fresh Citrus Cooler",
    description: "Blood orange, Amalfi lemon, fresh mint and sparkling water.",
    price: 220,
    featured: false,
  },
];

async function main() {
  for (const item of INITIAL_MENU_ITEMS) {
    await prisma.menuItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }
  console.log(`Seeded ${INITIAL_MENU_ITEMS.length} menu items.`);
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
