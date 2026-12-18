import { CategorySlug, Product } from "@/types/product";
import { unsplash } from "@/lib/catalog";

type Seed = {
  name: string;
  category: CategorySlug;
  type: string;
  occasions: string[];
  price: number;
  oldPrice: number;
  images: string[];
  description: string;
  highlights: string[];
  rating?: number;
  reviews?: number;
  featured?: boolean;
  bestseller?: boolean;
  sameDay?: boolean;
  midnight?: boolean;
  addon?: boolean;
  sizes?: [string, number][];
};

const img = (id: string) => (id.startsWith("/") ? id : unsplash(id));

const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const flowerSizes: [string, number][] = [["Regular", 0], ["Large", 400], ["Premium", 900]];
const cakeSizes: [string, number][] = [["Half Kg", 0], ["1 Kg", 450], ["2 Kg", 1300]];

const skuPrefix: Record<CategorySlug, string> = {
  flowers: "FL",
  cakes: "CK",
  combos: "CB",
  plants: "PL",
  gifts: "GF",
};

const seeds: Seed[] = [
  // Flowers
  {
    name: "Luxury Pink Roses", category: "flowers", type: "Roses",
    occasions: ["birthday", "anniversary", "love-romance", "thank-you"],
    price: 699, oldPrice: 999, rating: 4.9, reviews: 128, featured: true, bestseller: true,
    images: ["/images/products/rose.png", "1582794543139-8ac9cb0f7b11", "1518895949257-7621c3c786d7"],
    description: "Twelve premium pink roses hand-tied with seasonal fillers and wrapped in blush paper. A timeless way to say you care.",
    highlights: ["12 pink roses", "Seasonal fillers", "Premium blush wrapping", "Ribbon bow"],
    sizes: flowerSizes,
  },
  {
    name: "Red Roses Romance", category: "flowers", type: "Roses",
    occasions: ["love-romance", "anniversary", "birthday"],
    price: 749, oldPrice: 999, rating: 4.8, reviews: 342, featured: true, bestseller: true,
    images: ["1494972308805-463bc619d34e", "1559563362-c667ba5f5480", "1496062031456-07b8f162a322"],
    description: "A classic bunch of velvety red roses, the universal language of love. Hand-tied by our Gurugram florists.",
    highlights: ["15 red roses", "Green fillers", "Red & black wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Single Red Rose in a Box", category: "flowers", type: "Roses",
    occasions: ["love-romance", "sorry"],
    price: 349, oldPrice: 449, rating: 4.6, reviews: 74,
    images: ["1496062031456-07b8f162a322", "1559563362-c667ba5f5480"],
    description: "One long-stemmed red rose presented in a keepsake box. Small gesture, big meaning.",
    highlights: ["1 long-stem red rose", "Keepsake gift box"],
  },
  {
    name: "Rainbow Roses Bouquet", category: "flowers", type: "Roses",
    occasions: ["birthday", "congratulations"],
    price: 1899, oldPrice: 2299, rating: 4.7, reviews: 41, featured: true,
    images: ["1508610048659-a06b669e3321"],
    description: "Rare multi-coloured roses that bring every colour of joy into one bouquet.",
    highlights: ["10 rainbow roses", "Premium wrapping"],
    midnight: false,
  },
  {
    name: "Peach Garden Bouquet", category: "flowers", type: "Mixed Flowers",
    occasions: ["birthday", "thank-you", "congratulations"],
    price: 1099, oldPrice: 1399, rating: 4.8, reviews: 96, bestseller: true,
    images: ["1591886960571-74d43a9d4166", "1582794543139-8ac9cb0f7b11"],
    description: "Soft peach and pink roses with garden blooms in a lush, romantic arrangement.",
    highlights: ["Peach & pink roses", "Seasonal garden blooms", "Kraft wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Pastel Dreams Bouquet", category: "flowers", type: "Mixed Flowers",
    occasions: ["birthday", "thank-you", "get-well-soon"],
    price: 1249, oldPrice: 1599, rating: 4.9, reviews: 58, featured: true,
    images: ["1563241527-3004b7be0ffd", "1487530811176-3780de880c2d"],
    description: "A dreamy mix of pastel roses, carnations and eucalyptus for someone who loves soft tones.",
    highlights: ["Pastel roses & carnations", "Eucalyptus", "Paper wrap"],
    sizes: flowerSizes,
  },
  {
    name: "Wild Garden Mix", category: "flowers", type: "Mixed Flowers",
    occasions: ["birthday", "congratulations"],
    price: 1349, oldPrice: 1699, rating: 4.7, reviews: 37,
    images: ["1487530811176-3780de880c2d", "1457089328109-e5d9bd499191"],
    description: "A florist's-choice mix of seasonal flowers, arranged loosely for a natural, just-picked look.",
    highlights: ["Seasonal florist's choice", "Approx. 20 stems"],
    sizes: flowerSizes,
  },
  {
    name: "Mixed Flower Basket", category: "flowers", type: "Mixed Flowers",
    occasions: ["birthday", "anniversary", "congratulations", "get-well-soon"],
    price: 1299, oldPrice: 1699, rating: 5.0, reviews: 212, featured: true, bestseller: true,
    images: ["/images/products/basket.png", "1457089328109-e5d9bd499191"],
    description: "A cane basket brimming with fresh seasonal flowers, ready to display as soon as it arrives.",
    highlights: ["Cane basket", "Approx. 25 stems", "Floral foam to keep blooms hydrated"],
  },
  {
    name: "Romantic Bouquet", category: "flowers", type: "Mixed Flowers",
    occasions: ["love-romance", "anniversary"],
    price: 999, oldPrice: 1399, rating: 4.7, reviews: 65,
    images: ["/images/products/bouquet.png", "/images/products/premium-bouquet.png"],
    description: "Romantic bouquet prepared with premium fresh flowers for your loved ones.",
    highlights: ["Roses & lilies", "Premium wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Heart of Blooms", category: "flowers", type: "Mixed Flowers",
    occasions: ["love-romance", "anniversary", "birthday"],
    price: 2499, oldPrice: 2999, rating: 4.9, reviews: 44, featured: true,
    images: ["1526047932273-341f2a7631f9"],
    description: "A heart-shaped arrangement of roses and carnations — a showstopper for the one who has your heart.",
    highlights: ["Heart-shaped arrangement", "Roses & carnations", "Approx. 40 stems"],
    midnight: true,
  },
  {
    name: "White Lily Bouquet", category: "flowers", type: "Lilies",
    occasions: ["sympathy", "anniversary", "thank-you"],
    price: 899, oldPrice: 1199, rating: 4.8, reviews: 96, featured: true,
    images: ["/images/products/lily.png", "1525310072745-f49212b5ac6d"],
    description: "Elegant white Asiatic lilies for weddings, anniversaries and moments of quiet reflection.",
    highlights: ["5 lily stems", "Green fillers", "White wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Pink Tulips", category: "flowers", type: "Tulips",
    occasions: ["birthday", "love-romance", "thank-you"],
    price: 1599, oldPrice: 1999, rating: 4.8, reviews: 104, featured: true,
    images: ["/images/products/tulip.png", "1520763185298-1b434c919102", "1561181286-d3fee7d55364"],
    description: "Imported pink tulips with fresh blossoms and elegant wrapping.",
    highlights: ["10 imported tulips", "Premium wrapping"],
    sameDay: false,
  },
  {
    name: "Tulips in a Glass Vase", category: "flowers", type: "Tulips",
    occasions: ["birthday", "congratulations", "thank-you"],
    price: 1999, oldPrice: 2499, rating: 4.7, reviews: 29,
    images: ["1561181286-d3fee7d55364", "1520763185298-1b434c919102"],
    description: "Pink and white tulips arranged in a clear glass vase they can keep.",
    highlights: ["12 tulips", "Glass vase included"],
    sameDay: false,
  },
  {
    name: "Sunshine Sunflowers", category: "flowers", type: "Sunflowers",
    occasions: ["congratulations", "get-well-soon", "birthday"],
    price: 899, oldPrice: 1199, rating: 4.8, reviews: 88, bestseller: true,
    images: ["1597848212624-a19eb35e2651", "1470509037663-253afd7f0f51", "1455659817273-f96807779a8a"],
    description: "Bright sunflowers that bring instant cheer — perfect for new beginnings and speedy recoveries.",
    highlights: ["6 sunflowers", "Yellow wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Sunflower & Roses Kraft Bouquet", category: "flowers", type: "Sunflowers",
    occasions: ["congratulations", "thank-you", "birthday"],
    price: 1149, oldPrice: 1449, rating: 4.7, reviews: 51,
    images: ["1567696153798-9111f9cd3d0d", "1597848212624-a19eb35e2651"],
    description: "Sunflowers paired with roses and wildflowers in rustic kraft paper.",
    highlights: ["Sunflowers & roses", "Kraft wrapping"],
  },
  {
    name: "Gerbera Daisy Delight", category: "flowers", type: "Carnations & Gerberas",
    occasions: ["get-well-soon", "thank-you", "sorry"],
    price: 599, oldPrice: 799, rating: 4.6, reviews: 72,
    images: ["1606041008023-472dfb5e530f"],
    description: "Cheerful gerbera daisies in a mix of colours — simple, joyful and great value.",
    highlights: ["10 gerberas", "Paper wrapping"],
    sizes: flowerSizes,
  },
  {
    name: "Red Carnation Bunch", category: "flowers", type: "Carnations & Gerberas",
    occasions: ["love-romance", "sorry", "thank-you"],
    price: 549, oldPrice: 699, rating: 4.5, reviews: 33,
    images: ["1457089328109-e5d9bd499191"],
    description: "A bright bunch of red carnations and roses — long-lasting and full of feeling.",
    highlights: ["12 carnations", "Cellophane wrap"],
  },
  // Cakes
  {
    name: "Chocolate Truffle Cake", category: "cakes", type: "Chocolate Cakes",
    occasions: ["birthday", "anniversary", "congratulations"],
    price: 649, oldPrice: 799, rating: 4.9, reviews: 410, featured: true, bestseller: true,
    images: ["1578985545062-69928b1d9587", "1586985289688-ca3cf47d3e6e"],
    description: "Moist chocolate sponge layered with rich truffle ganache. Our best-selling cake, baked fresh on order.",
    highlights: ["Chocolate sponge", "Truffle ganache", "Baked fresh on order"],
    sizes: cakeSizes, midnight: true,
  },
  {
    name: "Chocolate Ombre Cake", category: "cakes", type: "Chocolate Cakes",
    occasions: ["birthday", "anniversary"],
    price: 899, oldPrice: 1099, rating: 4.7, reviews: 63,
    images: ["1586985289688-ca3cf47d3e6e", "1578985545062-69928b1d9587"],
    description: "Three shades of chocolate cream piped into a beautiful ombre finish.",
    highlights: ["Ombre chocolate cream", "Chocolate sponge"],
    sizes: cakeSizes,
  },
  {
    name: "Strawberry Cream Cake", category: "cakes", type: "Fruit Cakes",
    occasions: ["birthday", "anniversary", "congratulations"],
    price: 749, oldPrice: 899, rating: 4.8, reviews: 121, bestseller: true,
    images: ["1535141192574-5d4897c12636"],
    description: "Vanilla sponge with whipped cream and fresh strawberries and berries on top.",
    highlights: ["Fresh strawberries", "Whipped cream", "Vanilla sponge"],
    sizes: cakeSizes,
  },
  {
    name: "Rainbow Celebration Cake", category: "cakes", type: "Designer Cakes",
    occasions: ["birthday", "congratulations"],
    price: 1199, oldPrice: 1499, rating: 4.8, reviews: 47, featured: true,
    images: ["1464347744102-11db6282f854", "1464349095431-e9a21285b5f3", "1527481138388-31827a7c94d5"],
    description: "Six colourful layers of vanilla sponge with sprinkles — a party in every slice.",
    highlights: ["6 rainbow layers", "Sprinkle crust"],
    sizes: cakeSizes,
  },
  {
    name: "Macaron Drip Cake", category: "cakes", type: "Designer Cakes",
    occasions: ["birthday", "anniversary"],
    price: 1499, oldPrice: 1799, rating: 4.9, reviews: 32,
    images: ["1562440499-64c9a111f713"],
    description: "A pastel drip cake crowned with French macarons. Looks as good as it tastes.",
    highlights: ["Pastel drip", "Macaron topping"],
    sizes: cakeSizes,
  },
  {
    name: "Pink Funfetti Cake", category: "cakes", type: "Designer Cakes",
    occasions: ["birthday"],
    price: 999, oldPrice: 1199, rating: 4.7, reviews: 28,
    images: ["1621303837174-89787a7d4729"],
    description: "Pink buttercream, funfetti sponge and a drippy finish — made for birthday girls of all ages.",
    highlights: ["Funfetti sponge", "Pink buttercream"],
    sizes: cakeSizes,
  },
  {
    name: "Classic Tiramisu Cake", category: "cakes", type: "Designer Cakes",
    occasions: ["anniversary", "thank-you"],
    price: 949, oldPrice: 1149, rating: 4.8, reviews: 54,
    images: ["1571115177098-24ec42ed204d"],
    description: "Coffee-soaked sponge layered with mascarpone cream and dusted with cocoa.",
    highlights: ["Coffee sponge", "Mascarpone cream"],
    sizes: cakeSizes,
  },
  {
    name: "Red Velvet Cupcakes (6)", category: "cakes", type: "Cupcakes",
    occasions: ["birthday", "love-romance", "thank-you"],
    price: 549, oldPrice: 649, rating: 4.7, reviews: 76,
    images: ["1614707267537-b85aaf00c4b7"],
    description: "Six red velvet cupcakes topped with cream cheese frosting.",
    highlights: ["Box of 6", "Cream cheese frosting"],
  },
  // Combos
  {
    name: "Roses & Chocolate Truffle Cake", category: "combos", type: "Flowers & Cakes",
    occasions: ["birthday", "anniversary", "love-romance"],
    price: 1299, oldPrice: 1649, rating: 4.9, reviews: 256, featured: true, bestseller: true,
    images: ["1494972308805-463bc619d34e", "1578985545062-69928b1d9587"],
    description: "Our best-selling red roses with a half-kg chocolate truffle cake — the perfect celebration pair.",
    highlights: ["12 red roses", "Half kg chocolate truffle cake"],
    midnight: true,
  },
  {
    name: "Pink Blooms & Strawberry Cake", category: "combos", type: "Flowers & Cakes",
    occasions: ["birthday", "anniversary"],
    price: 1399, oldPrice: 1749, rating: 4.8, reviews: 88,
    images: ["/images/products/rose.png", "1535141192574-5d4897c12636"],
    description: "Pink roses with a fresh strawberry cream cake.",
    highlights: ["12 pink roses", "Half kg strawberry cake"],
  },
  {
    name: "Roses with Premium Chocolates", category: "combos", type: "Flowers & Chocolates",
    occasions: ["love-romance", "anniversary", "thank-you"],
    price: 1199, oldPrice: 1499, rating: 4.8, reviews: 91, bestseller: true,
    images: ["1582794543139-8ac9cb0f7b11", "1481391319762-47dff72954d9"],
    description: "Pink roses paired with a box of assorted premium chocolates.",
    highlights: ["10 pink roses", "Box of assorted chocolates"],
  },
  {
    name: "Red Roses & Teddy Love", category: "combos", type: "Flowers & Teddy",
    occasions: ["love-romance", "sorry"],
    price: 1149, oldPrice: 1399, rating: 4.7, reviews: 67,
    images: ["/images/products/giftbox.png", "1602734846297-9299fc2d4703"],
    description: "A red rose box with a soft 12-inch teddy bear to cuddle.",
    highlights: ["Red rose box", "12-inch teddy bear"],
    midnight: true,
  },
  {
    name: "Birthday Bash Combo", category: "combos", type: "Flowers & Cakes",
    occasions: ["birthday"],
    price: 1799, oldPrice: 2199, rating: 4.8, reviews: 49, featured: true,
    images: ["1487530811176-3780de880c2d", "1464347744102-11db6282f854", "1530103862676-de8c9debad1d"],
    description: "Mixed flower bouquet, rainbow cake and a bunch of balloons — everything for a birthday surprise.",
    highlights: ["Mixed flower bouquet", "Half kg rainbow cake", "5 balloons"],
  },
  // Plants
  {
    name: "Aloe Vera in Ceramic Pot", category: "plants", type: "Indoor Plants",
    occasions: ["get-well-soon", "thank-you", "congratulations"],
    price: 499, oldPrice: 649, rating: 4.6, reviews: 58,
    images: ["1509423350716-97f9360b4e09"],
    description: "Air-purifying, low-maintenance aloe vera in a white ceramic pot.",
    highlights: ["Aloe vera plant", "White ceramic pot", "Water once a week"],
  },
  {
    name: "Haworthia Succulent", category: "plants", type: "Succulents",
    occasions: ["thank-you", "congratulations"],
    price: 399, oldPrice: 499, rating: 4.7, reviews: 44, bestseller: true,
    images: ["1485955900006-10f4d324d411"],
    description: "A striped zebra succulent in a mint pot — the perfect desk companion.",
    highlights: ["Haworthia succulent", "Mint ceramic pot"],
  },
  {
    name: "Mini Cactus Pot", category: "plants", type: "Succulents",
    occasions: ["thank-you", "birthday"],
    price: 299, oldPrice: 399, rating: 4.5, reviews: 37,
    images: ["1459411552884-841db9b3cc2a"],
    description: "A cute cactus in a terracotta pot that thrives on neglect.",
    highlights: ["Cactus plant", "Terracotta pot"],
  },
  {
    name: "Ficus Bonsai", category: "plants", type: "Bonsai",
    occasions: ["congratulations", "anniversary", "thank-you"],
    price: 1499, oldPrice: 1899, rating: 4.8, reviews: 21,
    images: ["1512428813834-c702c7702b78"],
    description: "A 4-year-old ficus bonsai, believed to bring good luck and prosperity.",
    highlights: ["Ficus bonsai", "Ceramic tray pot"],
    sameDay: false,
  },
  {
    name: "Succulent Garden Tray", category: "plants", type: "Succulents",
    occasions: ["congratulations", "thank-you"],
    price: 899, oldPrice: 1099, rating: 4.6, reviews: 19,
    images: ["1520302630591-fd1c66edc19d"],
    description: "Five assorted succulents planted together in a wooden tray.",
    highlights: ["5 succulents", "Wooden tray"],
  },
  // Gifts
  {
    name: "Assorted Chocolate Box", category: "gifts", type: "Chocolates",
    occasions: ["birthday", "thank-you", "love-romance"],
    price: 599, oldPrice: 749, rating: 4.7, reviews: 102, addon: true,
    images: ["1481391319762-47dff72954d9"],
    description: "A box of 16 assorted handmade chocolates.",
    highlights: ["16 chocolates", "Gift box"],
  },
  {
    name: "Chocolate Truffles (12)", category: "gifts", type: "Chocolates",
    occasions: ["birthday", "thank-you", "sorry"],
    price: 449, oldPrice: 549, rating: 4.6, reviews: 61, addon: true,
    images: ["1549007994-cb92caebd54b"],
    description: "Twelve cocoa-dusted chocolate truffles.",
    highlights: ["12 truffles"],
  },
  {
    name: "Surprise Gift Box", category: "gifts", type: "Hampers",
    occasions: ["birthday", "anniversary", "thank-you"],
    price: 1499, oldPrice: 1899, rating: 4.7, reviews: 35, featured: true,
    images: ["1549465220-1a8b9238cd48", "1513885535751-8b9238bd345a"],
    description: "A curated hamper with chocolates, a scented candle and a mini plant.",
    highlights: ["Chocolates", "Scented candle", "Mini succulent"],
  },
  {
    name: "Red Gift Hamper", category: "gifts", type: "Hampers",
    occasions: ["anniversary", "love-romance"],
    price: 1999, oldPrice: 2499, rating: 4.8, reviews: 18,
    images: ["1513885535751-8b9238bd345a"],
    description: "A luxurious red hamper with chocolates, a rose and a personalised card.",
    highlights: ["Chocolates", "Single rose", "Personalised card"],
  },
  {
    name: "Red Rose Box", category: "gifts", type: "Hampers",
    occasions: ["love-romance", "anniversary"],
    price: 1499, oldPrice: 1999, rating: 4.9, reviews: 88, bestseller: true,
    images: ["/images/products/giftbox.png"],
    description: "Luxury red rose gift box crafted for unforgettable moments.",
    highlights: ["16 red roses", "Luxury box"],
  },
  {
    name: "Party Balloons Bunch", category: "gifts", type: "Balloons",
    occasions: ["birthday", "congratulations"],
    price: 299, oldPrice: 399, rating: 4.5, reviews: 39, addon: true,
    images: ["1530103862676-de8c9debad1d"],
    description: "Five helium-filled metallic balloons.",
    highlights: ["5 helium balloons"],
  },
  {
    name: "Cuddly Teddy Bear", category: "gifts", type: "Teddies",
    occasions: ["love-romance", "birthday", "sorry"],
    price: 499, oldPrice: 649, rating: 4.6, reviews: 53, addon: true,
    images: ["1602734846297-9299fc2d4703"],
    description: "A super-soft 12-inch teddy bear.",
    highlights: ["12-inch teddy"],
  },
  {
    name: "Greeting Card", category: "gifts", type: "Greeting Cards",
    occasions: ["birthday", "anniversary", "thank-you", "sorry", "get-well-soon", "congratulations"],
    price: 99, oldPrice: 149, rating: 4.5, reviews: 210, addon: true,
    images: ["1607344645866-009c320b63e0"],
    description: "A premium greeting card with your handwritten-style message.",
    highlights: ["Premium card stock", "Your message printed inside"],
  },
];

export const products: Product[] = seeds.map((seed, index) => {
  const slug = slugify(seed.name);
  const variants = (seed.sizes ?? [["Standard", 0]]).map(([label, extra]) => ({
    label,
    price: seed.price + extra,
    oldPrice: seed.oldPrice + extra,
  }));

  return {
    id: index + 1,
    slug,
    sku: `PB-${skuPrefix[seed.category]}-${String(index + 1).padStart(3, "0")}`,
    brand: "PinkBuds",
    name: seed.name,
    category: seed.category,
    type: seed.type,
    occasions: seed.occasions,
    description: seed.description,
    highlights: seed.highlights,
    price: seed.price,
    oldPrice: seed.oldPrice,
    discount: `${Math.round((1 - seed.price / seed.oldPrice) * 100)}% OFF`,
    variants,
    rating: seed.rating ?? 4.6,
    reviews: seed.reviews ?? 20,
    stock: 20,
    featured: seed.featured ?? false,
    bestseller: seed.bestseller ?? false,
    sameDay: seed.sameDay ?? true,
    midnight: seed.midnight ?? (seed.category === "cakes" || seed.category === "combos" || seed.type === "Roses"),
    egglessOption: seed.category === "cakes",
    personalizable: seed.category === "cakes",
    addon: seed.addon ?? false,
    image: img(seed.images[0]),
    gallery: seed.images.map(img),
  };
});
