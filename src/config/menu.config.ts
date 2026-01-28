/**
 * Menu Configuration
 * Update this file to change menu items and pricing
 */

export interface PricingTier {
  guests: number;
  price: number;
}

export interface ServicePackage {
  id: string;
  name: string;
  duration: number; // hours
  description: string;
  tiers: PricingTier[];
}

export interface MenuItem {
  id: string;
  name: string;
  nameEs?: string;
  description?: string;
  category: "meat" | "seafood" | "vegetarian";
  available: boolean;
}

export interface ExtraItem {
  id: string;
  name: string;
  nameEs?: string;
  price: number;
  unit: string; // "per item", "serves 40-50", etc.
  description?: string;
}

export interface IncludedItem {
  id: string;
  name: string;
  nameEs?: string;
}

export const menuConfig = {
  // Service Packages
  packages: [
    {
      id: "2-hour",
      name: "2-Hour Service",
      duration: 2,
      description: "Perfect for smaller gatherings and parties",
      tiers: [
        { guests: 25, price: 395 },
        { guests: 50, price: 495 },
        { guests: 75, price: 595 },
      ],
    },
    {
      id: "3-hour",
      name: "3-Hour Service",
      duration: 3,
      description: "Ideal for larger events and celebrations",
      tiers: [
        { guests: 100, price: 695 },
        { guests: 125, price: 795 },
        { guests: 150, price: 895 },
        { guests: 175, price: 995 },
        { guests: 200, price: 1095 },
      ],
    },
  ] as ServicePackage[],

  // Extra Hour Pricing
  extraHourRate: 40,

  // Setup Info
  setupInfo: "We arrive an hour early to prepare at no additional charge",

  // Meat Options (choice of 4 included)
  meatsIncluded: 4,
  meats: [
    { id: "asada", name: "Asada", nameEs: "Asada", category: "meat", available: true },
    { id: "pastor", name: "Pastor", nameEs: "Pastor", category: "meat", available: true },
    { id: "chicken", name: "Chicken", nameEs: "Pollo", category: "meat", available: true },
    { id: "chorizo", name: "Chorizo", nameEs: "Chorizo", category: "meat", available: true },
    { id: "fish", name: "Fish Fillet", nameEs: "Filete de Pescado", category: "seafood", available: true },
    { id: "shrimp", name: "Shrimp Fajitas", nameEs: "Fajitas de Camarón", category: "seafood", available: true },
    { id: "veggies", name: "Veggies", nameEs: "Vegetales", category: "vegetarian", available: true },
    { id: "alambres", name: "Alambres", nameEs: "Alambres", category: "meat", available: true },
  ] as MenuItem[],

  // Included Items (comes with every package)
  included: [
    { id: "tortillas", name: "Corn Tortillas", nameEs: "Tortillas de Maíz" },
    { id: "red-sauce", name: "Red Hot Sauce", nameEs: "Salsa Roja" },
    { id: "green-sauce", name: "Green Hot Sauce", nameEs: "Salsa Verde" },
    { id: "radishes", name: "Radishes", nameEs: "Rábanos" },
    { id: "onion-cilantro", name: "Onion & Cilantro", nameEs: "Cebolla y Cilantro" },
    { id: "lemons", name: "Lemons", nameEs: "Limones" },
    { id: "plates-napkins", name: "Plates & Napkins", nameEs: "Platos y Servilletas" },
    { id: "forks", name: "Forks (with rice/beans)", nameEs: "Tenedores (con arroz/frijoles)" },
    { id: "cups-ice", name: "Cups & Ice (with agua fresca)", nameEs: "Vasos y Hielo (con agua fresca)" },
  ] as IncludedItem[],

  // Extra Items (à la carte)
  extras: [
    { id: "rice", name: "Rice", nameEs: "Arroz", price: 40, unit: "serves 40-50" },
    { id: "beans", name: "Beans", nameEs: "Frijoles", price: 40, unit: "serves 40-50" },
    { id: "quesadillas", name: "Quesadillas", nameEs: "Quesadillas", price: 30, unit: "serves 40-50" },
    { id: "jalapenos-onions", name: "Jalapeños & Grilled Onions", nameEs: "Jalapeños y Cebollas Asadas", price: 20, unit: "serves 40-50" },
    { id: "guacamole", name: "Fresh Guacamole & Chips", nameEs: "Guacamole Fresco y Totopos", price: 40, unit: "serves 40-50" },
    { id: "salsa-chips", name: "Fresh Salsa & Chips", nameEs: "Salsa Fresca y Totopos", price: 40, unit: "serves 40-50" },
    { id: "agua-fresca", name: "Agua Fresca", nameEs: "Agua Fresca", price: 25, unit: "serves 40-50", description: "Horchata, Jamaica, Lemon, Pineapple, Tamarindo, or Melon" },
    { id: "salad", name: "Salad", nameEs: "Ensalada", price: 30, unit: "serves 40-50" },
    { id: "cheeseburger", name: "Cheeseburgers", nameEs: "Hamburguesas con Queso", price: 4, unit: "each" },
    { id: "hotdog", name: "Hot Dogs", nameEs: "Hot Dogs", price: 2, unit: "each" },
  ] as ExtraItem[],

  // Agua Fresca Flavors
  aguaFrescaFlavors: ["Horchata", "Jamaica", "Lemon", "Pineapple", "Tamarindo", "Melon"],
};

export type MenuConfig = typeof menuConfig;
