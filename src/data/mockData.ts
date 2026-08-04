import { CategoryInfo, MenuItem, GalleryItem, Testimonial, ExperienceHighlight } from '../types';
import heroImage from '../assets/images/kulture_hero_cafe_1785759818482.jpg';
import latteArtImage from '../assets/images/kulture_latte_art_1785759836089.jpg';
import brunchSpreadImage from '../assets/images/kulture_brunch_spread_1785759855011.jpg';
import storefrontRealImage from '../assets/images/kulture_storefront_real_1785761953149.jpg';
import knafehCrepeImage from '../assets/images/kulture_knafeh_crepe_1785761976920.jpg';

export const HERO_IMAGE = storefrontRealImage;
export const LATTE_ART_IMAGE = latteArtImage;
export const BRUNCH_SPREAD_IMAGE = brunchSpreadImage;
export const STOREFRONT_REAL_IMAGE = storefrontRealImage;
export const KNAFEH_CREPE_IMAGE = knafehCrepeImage;

export const BRAND_VALUES = [
  {
    title: 'Slow Mornings',
    tagline: 'Mindful Beginnings',
    description: 'We believe mornings should never be rushed. Wake up to the soothing aroma of single-origin beans roasted to perfection, accompanied by freshly baked sourdough and warm golden sunlight.',
    image: latteArtImage,
    icon: 'Sun'
  },
  {
    title: 'Artisanal Coffee',
    tagline: 'Precision & Craft',
    description: 'Our Q-grader certified baristas meticulously extract each espresso shot using micro-lot beans sourced ethically from high-altitude estates.',
    image: latteArtImage,
    icon: 'Coffee'
  },
  {
    title: 'Handcrafted Food',
    tagline: 'Farm-to-Table Elegance',
    description: 'Every dish is a blend of comfort and culinary finesse. From classic French crepes to 48-hour slow-fermented crusts, quality is never compromised.',
    image: brunchSpreadImage,
    icon: 'Utensils'
  },
  {
    title: 'Warm Kulture',
    tagline: 'A Sense of Belonging',
    description: 'Designed as a sanctuary for creators, lovers, families, and thinkers. Generous seating, soft acoustic music, and intuitive hospitality make every visit feel like coming home.',
    image: storefrontRealImage,
    icon: 'Heart'
  }
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'ck-signature-coffee',
    name: 'CK Signature Coffee',
    tagline: 'Craft House Specials',
    description: 'Our famed Roasted Almond Cinnamon Latte, Dirty Matcha, Biscoff Lattes, and Spanish Espresso blends.',
    image: latteArtImage,
    itemCount: 8
  },
  {
    id: 'classic-coffee',
    name: 'Classic Coffee',
    tagline: 'Hot & Iced Espresso',
    description: 'Traditional espresso extractions, velvety lattes, cappuccinos, cortados, and macadamia pours.',
    image: latteArtImage,
    itemCount: 10
  },
  {
    id: 'crepes',
    name: 'French Crêpes',
    tagline: 'Sweet French Magic',
    description: 'Classic French crêpes delicately folded and filled with sweet perfection, including Dubai Chocolate Knafeh & Apple Pie Ala Mode.',
    image: knafehCrepeImage,
    itemCount: 8
  },
  {
    id: 'non-coffee',
    name: 'Signature Non-Coffee',
    tagline: 'Teas, Shakes & Matcha',
    description: 'Fresh fruit shakes, Ceremonial Matcha Lattes, Chai Tea, and refreshing Shaken Lychee/Peach Teas.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    itemCount: 8
  },
  {
    id: 'cocktails',
    name: 'All Day Happy Hour & Cocktails',
    tagline: 'Dream • Drink • Dine',
    description: 'Frozen Watermelon Mojito, Aperol Spritz, Spicy Mango Margarita, Espresso Martinis, and Sangrias.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    itemCount: 16
  },
  {
    id: 'beers-wines',
    name: 'Beers, Wines & Beverages',
    tagline: 'Curated Cellar',
    description: 'San Miguel, Heineken, Stella Artois, Convento Da Vila Red/White Wines, and Bundaberg sparkling elixirs.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    itemCount: 10
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // CK SIGNATURE COFFEE
  {
    id: 'ck1',
    name: 'Roasted Almond Cinnamon Latte (Hot)',
    category: 'ck-signature-coffee',
    price: 199,
    description: 'House espresso blended with roasted almond reduction, steamed velvety milk, and dusted with warm Ceylon cinnamon.',
    image: latteArtImage,
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegetarian'],
    pairing: 'Dubai Chocolate Knafeh Crepe',
    prepTime: '4 min'
  },
  {
    id: 'ck2',
    name: 'Roasted Almond Cinnamon Latte (Iced)',
    category: 'ck-signature-coffee',
    price: 205,
    description: 'Chilled signature espresso over ice with roasted almond syrup, fresh milk, and a dusting of cinnamon.',
    image: latteArtImage,
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸'],
    pairing: 'Nutella Banana Crepe',
    prepTime: '4 min'
  },
  {
    id: 'ck3',
    name: 'Dirty Matcha Latte (Iced)',
    category: 'ck-signature-coffee',
    price: 245,
    description: 'Layered Uji ceremonial grade matcha with cold milk and a pulled double shot of specialty espresso over ice.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸'],
    pairing: 'Apple Pie Ala Mode Crepe',
    prepTime: '5 min'
  },
  {
    id: 'ck4',
    name: 'Banana Biscoff Latte (Hot/Iced)',
    category: 'ck-signature-coffee',
    price: 249,
    description: 'Double shot espresso infused with ripe banana, smooth Lotus Biscoff cookie spread, and creamy milk topped with cookie crumbs.',
    image: 'https://images.unsplash.com/photo-1517701574526-815347d9018e?auto=format&fit=crop&w=800&q=80',
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸'],
    pairing: 'Double Chocolate Fudge Crepe',
    prepTime: '5 min'
  },
  {
    id: 'ck5',
    name: 'Biscoff Latte (Hot/Iced)',
    category: 'ck-signature-coffee',
    price: 249,
    description: 'Rich espresso folded with warmed Lotus Biscoff speculoos cream and micro-foamed milk.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Best Seller 🌸'],
    pairing: 'Citrus Sugar Crepe',
    prepTime: '4 min'
  },
  {
    id: 'ck6',
    name: 'Spanish Latte (Hot/Iced)',
    category: 'ck-signature-coffee',
    price: 180,
    description: 'Double espresso pulled from Ethiopian beans, sweetened condensed milk, and silky textured milk foam.',
    image: latteArtImage,
    isPopular: true,
    dietary: ['Best Seller 🌸'],
    pairing: 'Strawberry Mango Crepe',
    prepTime: '4 min'
  },

  // CLASSIC COFFEE
  {
    id: 'cc1',
    name: 'Espresso',
    category: 'classic-coffee',
    price: 99,
    description: 'Concentrated double shot of single-origin beans with a golden, velvety crema.',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegan', 'Gluten-Free'],
    prepTime: '2 min'
  },
  {
    id: 'cc2',
    name: 'Long Black (Hot/Iced)',
    category: 'classic-coffee',
    price: 150,
    description: 'Double espresso poured over hot or ice-chilled purified mineral water.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegan'],
    prepTime: '3 min'
  },
  {
    id: 'cc3',
    name: 'Latte (Hot/Iced)',
    category: 'classic-coffee',
    price: 170,
    description: 'Rich espresso balanced with steamed milk and a light layer of micro-foam.',
    image: latteArtImage,
    dietary: ['Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'cc4',
    name: 'Cappuccino (Hot/Iced)',
    category: 'classic-coffee',
    price: 170,
    description: 'Equal parts espresso, steamed milk, and deep aerated milk foam, dusted with cocoa.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'cc5',
    name: 'Cortado (Hot)',
    category: 'classic-coffee',
    price: 170,
    description: 'Equal parts espresso and warm silky milk served in a short glass.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    prepTime: '3 min'
  },
  {
    id: 'cc6',
    name: 'Hazelnut Latte (Hot/Iced)',
    category: 'classic-coffee',
    price: 225,
    description: 'Espresso with roasted Italian hazelnut syrup and steamed milk.',
    image: latteArtImage,
    dietary: ['Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'cc7',
    name: 'Macadamia Latte (Hot/Iced)',
    category: 'classic-coffee',
    price: 225,
    description: 'Creamy macadamia nut essence combined with espresso and milk.',
    image: latteArtImage,
    dietary: ['Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'cc8',
    name: 'Caramel Latte (Hot/Iced)',
    category: 'classic-coffee',
    price: 249,
    description: 'Slow-cooked caramel sauce infused with double shot espresso and warm milk.',
    image: latteArtImage,
    dietary: ['Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'cc9',
    name: 'Dirty Chai Tea Latte (Hot/Iced)',
    category: 'classic-coffee',
    price: 249,
    description: 'Spiced black tea chai, steamed milk, and an added shot of specialty espresso.',
    image: 'https://images.unsplash.com/photo-1517701574526-815347d9018e?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    prepTime: '5 min'
  },

  // FRENCH CREPES
  {
    id: 'cr1',
    name: 'Dubai Chocolate Knafeh Crepe',
    category: 'crepes',
    price: 345,
    description: 'Dubai chocolate, pistachio knafeh crunch, chocolate ganache, pistachio chocolate drizzle, and roasted pistachio nuts.',
    image: knafehCrepeImage,
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegetarian', 'Contains Nuts'],
    pairing: 'Dirty Matcha Latte',
    prepTime: '10 min'
  },
  {
    id: 'cr2',
    name: 'Apple Pie Ala Mode Crepe',
    category: 'crepes',
    price: 325,
    description: 'Cinnamon spiced stewed apples, shortbread cookie crumbs, rich caramel drizzle, served with a scoop of Madagascar vanilla ice cream.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    isChefSignature: true,
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegetarian'],
    pairing: 'Spanish Latte',
    prepTime: '8 min'
  },
  {
    id: 'cr3',
    name: 'Strawberry Mango Crepe',
    category: 'crepes',
    price: 345,
    description: 'Fresh sliced strawberries, sweet Philippine mangoes, vanilla ice cream, and berry coulis fold.',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegetarian'],
    pairing: 'Shaken Peach Tea',
    prepTime: '8 min'
  },
  {
    id: 'cr4',
    name: 'Nutella Banana Crepe',
    category: 'crepes',
    price: 295,
    description: 'Generous Nutella hazelnut cocoa spread folded with fresh sliced caramelized bananas.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Contains Nuts'],
    pairing: 'Cappuccino',
    prepTime: '7 min'
  },
  {
    id: 'cr5',
    name: 'Citrus Sugar Crepe',
    category: 'crepes',
    price: 199,
    description: 'Citrus honey glaze, candied citrus peel, and crisp shortbread cookie crumbs on warm folded crepe.',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    pairing: 'Hot Earl Grey Tea',
    prepTime: '6 min'
  },
  {
    id: 'cr6',
    name: 'Double Chocolate Fudge Crepe',
    category: 'crepes',
    price: 245,
    description: 'Warm chocolate hot fudge, white chocolate ganache, and dark/milk chocolate shavings.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    pairing: 'Roasted Almond Cinnamon Latte',
    prepTime: '7 min'
  },
  {
    id: 'cr7',
    name: 'Nutella Praline Crepe',
    category: 'crepes',
    price: 275,
    description: 'Housemade hazelnut praline sauce, Nutella drizzle, and toasted crunchy tree nuts.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    dietary: ['Contains Nuts', 'Vegetarian'],
    pairing: 'Cortado',
    prepTime: '7 min'
  },
  {
    id: 'cr8',
    name: 'White Chocolate Oreo Strawberry Crepe',
    category: 'crepes',
    price: 325,
    description: 'Silky white chocolate ganache, crushed Oreo cookies, and fresh farm strawberries.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegetarian'],
    pairing: 'Iced Matcha Latte',
    prepTime: '8 min'
  },

  // SIGNATURE NON-COFFEE
  {
    id: 'nc1',
    name: 'Matcha Latte (Hot/Iced)',
    category: 'non-coffee',
    price: 170,
    description: 'Ceremonial grade Japanese Uji matcha whisked with warm or iced milk.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegetarian'],
    prepTime: '4 min'
  },
  {
    id: 'nc2',
    name: 'Blended Iced Tea',
    category: 'non-coffee',
    price: 140,
    description: 'Signature house blend iced tea blended frozen with citrus blossom honey.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Best Seller 🌸', 'Vegan'],
    prepTime: '3 min'
  },
  {
    id: 'nc3',
    name: 'Fruit Shakes (Fresh Fruit)',
    category: 'non-coffee',
    price: 259,
    description: 'Choose your fresh fruit: Dalandan, Strawberry, Mango, Lychee, Melon, or Watermelon blended smooth.',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegan', 'Gluten-Free'],
    prepTime: '5 min'
  },
  {
    id: 'nc4',
    name: 'Shaken Lychee Tea',
    category: 'non-coffee',
    price: 170,
    description: 'Black tea hand-shaken over ice with sweet lychee nectar and real lychee fruit.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegan'],
    prepTime: '3 min'
  },
  {
    id: 'nc5',
    name: 'Shaken Peach Tea',
    category: 'non-coffee',
    price: 170,
    description: 'Refreshingly crisp peach tea shaken with crushed ice and mint.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    dietary: ['Vegan'],
    prepTime: '3 min'
  },

  // ALL DAY HAPPY HOUR & COCKTAILS
  {
    id: 'hh1',
    name: 'Frozen Watermelon Mojito',
    category: 'cocktails',
    price: 299,
    description: 'Fresh crushed watermelon, white rum, spearmint, lime juice, blended with micro-crushed ice.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSignature: true,
    dietary: ['Happy Hour ₱299', 'Best Seller 🌸'],
    prepTime: '5 min',
    ingredients: ['White Rum', 'Fresh Watermelon', 'Spearmint', 'Lime Juice', 'Crushed Ice', 'Cane Sugar'],
    flavorNotes: ['Refreshingly Sweet', 'Crisp Mint', 'Juicy Watermelon', 'Zesty Citrus'],
    glowColor: 'rgba(16, 185, 129, 0.25)',
    accentColor: '#10b981',
    particles: [
      { emoji: '🌿', name: 'Spearmint Leaf', x: -45, y: -30, size: 28, duration: 4 },
      { emoji: '🍉', name: 'Watermelon Wedge', x: 42, y: -25, size: 30, duration: 5 },
      { emoji: '🍋', name: 'Lime Slice', x: -38, y: 35, size: 26, duration: 4.5 },
      { emoji: '🧊', name: 'Ice Crystal', x: 40, y: 30, size: 24, duration: 3.8 },
      { emoji: '💧', name: 'Dew Drop', x: 0, y: -50, size: 18, duration: 3 },
    ]
  },
  {
    id: 'hh2',
    name: 'Espresso Martini',
    category: 'cocktails',
    price: 350,
    description: 'Kulture double shot espresso shaken with premium vodka and dark Kahlúa coffee liqueur.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    isChefSignature: true,
    isPopular: true,
    dietary: ['Chef Signature', 'Best Seller 🌸'],
    prepTime: '5 min',
    ingredients: ['Kulture Espresso Double Shot', 'Triple-Distilled Vodka', 'Kahlúa Coffee Liqueur', 'Vanilla Bean Infusion'],
    flavorNotes: ['Rich Roast Coffee', 'Velvety Espresso Crema', 'Dark Cocoa Finish', 'Smooth Vanilla'],
    glowColor: 'rgba(180, 83, 9, 0.28)',
    accentColor: '#d97706',
    particles: [
      { emoji: '☕', name: 'Coffee Bean', x: -42, y: -35, size: 26, duration: 4.2 },
      { emoji: '🍫', name: 'Dark Cocoa', x: 45, y: -20, size: 28, duration: 4.8 },
      { emoji: '✨', name: 'Golden Crema', x: -35, y: 40, size: 22, duration: 3.5 },
      { emoji: '🧊', name: 'Chill Ice', x: 38, y: 32, size: 24, duration: 4.0 },
    ]
  },
  {
    id: 'hh3',
    name: 'Aperol Spritz',
    category: 'cocktails',
    price: 299,
    description: 'Italian Aperol, Prosecco Superiore, sparkling soda, and fresh blood orange wedge.',
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Happy Hour ₱299'],
    prepTime: '4 min',
    ingredients: ['Italian Aperol', 'Prosecco Superiore', 'Sparkling Soda', 'Blood Orange Slice'],
    flavorNotes: ['Bittersweet Orange', 'Effervescent Bubbly', 'Herbal Botanicals', 'Crisp Finish'],
    glowColor: 'rgba(249, 115, 22, 0.25)',
    accentColor: '#f97316',
    particles: [
      { emoji: '🍊', name: 'Orange Peel', x: -40, y: -30, size: 30, duration: 4.6 },
      { emoji: '🥂', name: 'Prosecco Bubble', x: 40, y: -35, size: 26, duration: 3.6 },
      { emoji: '🧊', name: 'Cube Ice', x: -32, y: 38, size: 24, duration: 4.2 },
      { emoji: '🌿', name: 'Rosemary', x: 42, y: 25, size: 28, duration: 5.0 },
    ]
  },
  {
    id: 'hh4',
    name: 'Spicy Mango Margarita',
    category: 'cocktails',
    price: 299,
    description: 'Reposado tequila, ripe Philippine mango purée, lime, and signature Tajín chili salt rim.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Happy Hour ₱299'],
    prepTime: '5 min',
    ingredients: ['Reposado Tequila', 'Philippine Mango Purée', 'Fresh Lime Juice', 'Tajín Chili Salt Rim'],
    flavorNotes: ['Sweet Tropical Mango', 'Smoky Tequila', 'Tangy Citrus', 'Spicy Tajín Kick'],
    glowColor: 'rgba(234, 179, 8, 0.25)',
    accentColor: '#f59e0b',
    particles: [
      { emoji: '🥭', name: 'Sweet Mango', x: -44, y: -28, size: 30, duration: 4.4 },
      { emoji: '🌶️', name: 'Chili Flake', x: 42, y: -32, size: 26, duration: 3.9 },
      { emoji: '🍋', name: 'Zesty Lime', x: -36, y: 35, size: 26, duration: 4.8 },
      { emoji: '🧊', name: 'Rock Ice', x: 38, y: 28, size: 24, duration: 4.1 },
    ]
  },
  {
    id: 'hh5',
    name: 'Raspberry Limoncello Spritz',
    category: 'cocktails',
    price: 350,
    description: 'Artisanal Italian Limoncello, wild raspberry reduction, sparkling wine, and fresh muddled berries.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Most Loved', 'Craft Special'],
    prepTime: '4 min',
    ingredients: ['Italian Limoncello', 'Wild Raspberry Nectar', 'Sparkling Brut', 'Fresh Mint & Berries'],
    flavorNotes: ['Zesty Lemon', 'Tart Wild Raspberry', 'Fruity Sparkle', 'Fragrant Finish'],
    glowColor: 'rgba(236, 72, 153, 0.25)',
    accentColor: '#ec4899',
    particles: [
      { emoji: '🍓', name: 'Wild Raspberry', x: -42, y: -30, size: 28, duration: 4.3 },
      { emoji: '🍋', name: 'Lemon Wheel', x: 40, y: -28, size: 30, duration: 4.7 },
      { emoji: '🌸', name: 'Edible Blossom', x: -38, y: 36, size: 24, duration: 3.8 },
      { emoji: '✨', name: 'Effervescent Sparkle', x: 42, y: 30, size: 22, duration: 3.5 },
    ]
  },
  {
    id: 'hh6',
    name: 'Frozen Lychee Martini',
    category: 'cocktails',
    price: 370,
    description: 'Premium vodka, French lychee liqueur, whole lychee fruit, and a whisper of elderflower rose water.',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    isChefSignature: true,
    dietary: ['Chef Signature'],
    prepTime: '5 min',
    ingredients: ['Craft Vodka', 'Lychee Liqueur', 'Whole Lychee Fruit', 'Elderflower Rose Water'],
    flavorNotes: ['Floral Lychee Blossom', 'Sweet Tropical Nectar', 'Silky Smooth', 'Cool Botanical'],
    glowColor: 'rgba(244, 114, 182, 0.25)',
    accentColor: '#f472b6',
    particles: [
      { emoji: '🌸', name: 'Rose Petal', x: -40, y: -35, size: 26, duration: 4.5 },
      { emoji: '🍡', name: 'Lychee Fruit', x: 44, y: -25, size: 30, duration: 4.9 },
      { emoji: '🧊', name: 'Frosted Crystal', x: -35, y: 38, size: 24, duration: 4.0 },
      { emoji: '✨', name: 'Botanical Mist', x: 38, y: 32, size: 22, duration: 3.6 },
    ]
  },
  {
    id: 'hh7',
    name: 'Cucumber Mint Margarita',
    category: 'cocktails',
    price: 299,
    description: 'Blanco Tequila, cold-pressed cucumber juice, spearmint, lime, and organic agave nectar.',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Happy Hour ₱299'],
    prepTime: '4 min',
    ingredients: ['Blanco Tequila', 'Cold-Pressed Cucumber', 'Crushed Spearmint', 'Agave Nectar', 'Lime Juice'],
    flavorNotes: ['Crisp Garden Cucumber', 'Ultra Refreshing Mint', 'Clean Agave', 'Zesty Lime'],
    glowColor: 'rgba(20, 184, 166, 0.25)',
    accentColor: '#14b8a6',
    particles: [
      { emoji: '🥒', name: 'Cucumber Ribbon', x: -44, y: -28, size: 30, duration: 4.4 },
      { emoji: '🌿', name: 'Spearmint Sprig', x: 42, y: -30, size: 28, duration: 4.8 },
      { emoji: '🧊', name: 'Pure Ice', x: -34, y: 36, size: 24, duration: 3.9 },
      { emoji: '💧', name: 'Agave Drop', x: 40, y: 30, size: 20, duration: 3.4 },
    ]
  },
  {
    id: 'hh8',
    name: 'Classic Negroni',
    category: 'cocktails',
    price: 350,
    description: 'Dry London Gin, Campari Bitters, sweet red vermouth, and an expressed fresh orange twist.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    dietary: ['Classic Craft'],
    prepTime: '4 min',
    ingredients: ['Botanical London Gin', 'Campari Bitter', 'Rosso Sweet Vermouth', 'Fresh Orange Peel'],
    flavorNotes: ['Bittersweet Herbal', 'Rich Botanical Spices', 'Caramelized Orange', 'Bold Classic'],
    glowColor: 'rgba(220, 38, 38, 0.25)',
    accentColor: '#dc2626',
    particles: [
      { emoji: '🍊', name: 'Orange Twist', x: -40, y: -32, size: 30, duration: 4.6 },
      { emoji: '🧊', name: 'Big Cube Ice', x: 42, y: -28, size: 28, duration: 4.1 },
      { emoji: '🌿', name: 'Botanical Herb', x: -36, y: 38, size: 26, duration: 4.7 },
      { emoji: '✨', name: 'Ruby Glow', x: 38, y: 30, size: 22, duration: 3.8 },
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Cafe Kulture Storefront Sanctuary',
    category: 'interiors',
    image: storefrontRealImage,
    caption: 'Our architectural sanctuary featuring black marble brass-edged tables and woven rattan seating.',
    locationTag: 'SM MOA Entrance',
    likes: 840,
    aspectRatio: 'tall',
    story: 'Designed as an oasis of warmth and European cafe culture, our storefront merges raw architectural textures with soft ambient brass fixtures, inviting guests into a peaceful sanctuary away from the city hustle.'
  },
  {
    id: 'g2',
    title: 'Dubai Chocolate Knafeh Crepe',
    category: 'desserts',
    image: knafehCrepeImage,
    caption: 'Crispy knafeh crunch enveloped in melted Dubai milk chocolate and slow-roasted Turkish pistachios.',
    locationTag: 'Pastry & Crepe Bar',
    likes: 920,
    aspectRatio: 'square',
    story: 'An homage to modern Middle Eastern pastry arts. Freshly baked buckwheat crepe folded over shredded kataifi knafeh toasted in brown butter, drenched in melted artisanal Dubai chocolate ganache.'
  },
  {
    id: 'g3',
    title: 'Artisanal Pour-Over & Rosetta',
    category: 'coffee',
    image: latteArtImage,
    caption: 'Q-grader single-origin Ethiopian Geisha beans paired with micro-foamed oat milk.',
    locationTag: 'Espresso Craft Bar',
    likes: 512,
    aspectRatio: 'portrait',
    story: 'Crafted on our custom Synesso MVP Hydra espresso machine. We dial in each morning for optimal extraction, bringing out floral notes of jasmine, bergamot, and sweet stone fruit.'
  },
  {
    id: 'g4',
    title: 'Sunlit Afternoon Brunch',
    category: 'moments',
    image: brunchSpreadImage,
    caption: 'Savoring slow weekend mornings with avocado burrata toast, poached eggs, and iced matcha.',
    locationTag: 'Garden Terrace',
    likes: 418,
    aspectRatio: 'editorial',
    story: 'Golden hour filtering through our glass conservatory as guests share stories, fresh sourdough spreads, and signature cold brews under hanging flora.'
  },
  {
    id: 'g5',
    title: 'Monolithic Marble Espresso Bar',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
    caption: 'Hand-carved dark Nero Marquina marble counter framing our vintage copper coffee grinders.',
    locationTag: 'Greenhills Main Bar',
    likes: 675,
    aspectRatio: 'portrait',
    story: 'The focal point of our Greenhills sanctuary. A seamless slab of Nero Marquina marble, meticulously hand-honed and backlit by golden brass sconces.'
  },
  {
    id: 'g6',
    title: 'Truffle Mushroom Rigatoni',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80',
    caption: 'Handmade bronze-cut pasta tossed in black summer truffle cream and aged Parmigiano Reggiano.',
    locationTag: 'Kitchen Pass',
    likes: 789,
    aspectRatio: 'square',
    story: 'Every ribbon of pasta is extruded fresh in-house every morning using imported Italian semolina, then tossed with wild chanterelles and fragrant Umbrian black truffle pate.'
  },
  {
    id: 'g7',
    title: 'Ceremonial Grade Uji Matcha',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1000&q=80',
    caption: 'Whisked Japanese Uji matcha poured over chilled macadamia milk and clear sphere ice.',
    locationTag: 'Brew Lounge',
    likes: 630,
    aspectRatio: 'tall',
    story: 'Sourced directly from historical tea gardens in Uji, Kyoto. First-harvest leaves stone-ground into a vibrant jade powder, whisked traditionally with a bamboo chasen.'
  },
  {
    id: 'g8',
    title: 'Smoked Salmon Avocado Tartine',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=80',
    caption: 'Artisanal sourdough toast topped with whipped ricotta, avocado rose, and Norwegian smoked salmon.',
    locationTag: 'Brunch Kitchen',
    likes: 810,
    aspectRatio: 'wide',
    story: 'Fermented 36-hour sourdough baked in our stone deck ovens, layered with house-cured salmon, caper berries, and organic micro-greens.'
  },
  {
    id: 'g9',
    title: 'Dark Chocolate Hazelnut Tart',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    caption: 'Valrhona 70% dark chocolate ganache, caramelized Piedmont hazelnuts, and sea salt flakes.',
    locationTag: 'Pastry Laboratory',
    likes: 742,
    aspectRatio: 'portrait',
    story: 'A delicate cocoa sablé shell filled with velvety dark chocolate emulsion and crunchy praline, finished with 24k gold leaf and Maldon sea salt.'
  },
  {
    id: 'g10',
    title: 'Intimate Conversation Alcove',
    category: 'moments',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80',
    caption: 'Quiet corners designed for deep reflection, coffee tastings, and creative discussions.',
    locationTag: 'Mezzanine Library',
    likes: 588,
    aspectRatio: 'editorial',
    story: 'Tucked upstairs in our Greenhills haven, the Mezzanine features plush velvet armchairs, vintage acoustic vinyl turn-tables, and warm reading lamps.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Elena Rostova',
    role: 'Architect & Interior Stylist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '2 days ago',
    comment: 'Cafe Kulture is an architectural masterpiece! The Roasted Almond Cinnamon Latte and Dubai Chocolate Knafeh Crepe are absolute perfection.',
    favoriteDish: 'Roasted Almond Cinnamon Latte & Dubai Chocolate Crepe'
  },
  {
    id: 't2',
    author: 'Marcus Vance',
    role: 'Food Critic & Lifestyle Columnist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: '1 week ago',
    comment: 'The SM MOA and Greenhills locations deliver stunning consistency. Incredible French crepes and ₱299 All-Day Happy Hour cocktails!',
    favoriteDish: 'Dirty Matcha Latte & Frozen Watermelon Mojito'
  }
];

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    id: 'ambience',
    title: 'Acoustic & Aesthetic Sanctuary',
    subtitle: 'Designed for Serenity',
    description: 'Dark charcoal accents, brass-edged black marble tables, woven rattan chairs, and ambient warm lighting create a timeless aesthetic.',
    image: storefrontRealImage,
    badge: 'Store Atmosphere',
    stats: [
      { label: 'SM MOA Location', value: '10 AM - 10 PM' },
      { label: 'Greenhills Location', value: '8 AM - 10 PM' },
      { label: 'Happy Hour Cocktails', value: '₱299 All Day' }
    ]
  },
  {
    id: 'coffee-roast',
    title: 'Specialty Coffee & French Crepes',
    subtitle: 'Handcrafted Daily',
    description: 'Featuring our best-selling Roasted Almond Cinnamon Latte, Spanish Latte, and iconic Dubai Chocolate Knafeh Crepe.',
    image: knafehCrepeImage,
    badge: 'Signature Offerings',
    stats: [
      { label: 'Best Seller Crepes', value: '8 Variations' },
      { label: 'Oat Milk Upgrade', value: '+₱49' },
      { label: 'CK Dad Caps', value: '₱750' }
    ]
  }
];

export const CAFE_INFO = {
  name: 'Cafe Kulture',
  tagline: 'An Enchanting All-Day Dining Café',
  subtagline: 'Brunch • Lunch • Dinner & Everything In Between',
  slogan: 'DREAM . DRINK . DINE',
  email: 'reservations@cafekulture.com',
  phone: '+63 (02) 8888-5858',
  branches: [
    {
      id: 'moa',
      name: 'SM Mall of Asia',
      shortName: 'SM MOA',
      address: 'G/F Main Mall, SM Mall of Asia, Pasay City',
      hours: '10:00 AM – 10:00 PM',
      hoursShort: '10AM - 10PM',
      status: 'Open Daily 10:00 AM – 10:00 PM',
      googleMapsUrl: 'https://maps.google.com/?q=SM+Mall+of+Asia',
    },
    {
      id: 'greenhills',
      name: 'Greenhills',
      shortName: 'Greenhills',
      address: 'Connecticut St., Greenhills, San Juan City',
      hours: '8:00 AM – 10:00 PM',
      hoursShort: '8AM - 10PM',
      status: 'Open Daily 8:00 AM – 10:00 PM',
      googleMapsUrl: 'https://maps.google.com/?q=Greenhills+San+Juan',
    }
  ],
  hours: {
    moa: 'SM MOA : 10:00 AM – 10:00 PM',
    greenhills: 'Greenhills : 8:00 AM – 10:00 PM',
    kitchenLastCall: 'Kitchen last call 45 mins before closing'
  },
  features: [
    'Brunch • Lunch • Dinner & Everything In Between',
    'Specialty Single-Origin & Signature Lattes',
    'Classic French Crêpes & Dubai Chocolate Knafeh',
    'All-Day Happy Hour Cocktails at ₱299',
    'SM MOA (10AM-10PM) & Greenhills (8AM-10PM)'
  ]
};

