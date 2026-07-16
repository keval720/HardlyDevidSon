import glide from "../assets/Glide.png";
import FatBoy from "../assets/FatBoy.png";
import Iron883 from "../assets/Iron883.png";

const Bikes = [
  {
    id: 1,
    modelName: "Harley-Davidson Street Glide",
    modelDes:
      "Iconic touring bike with a batwing fairing, built for long highway rides.",
    bikeImage: glide,
  },
  {
    id: 2,
    modelName: "Harley-Davidson Fat Boy",
    modelDes:
      "Bold cruiser styling with a solid disc wheel and powerful V-twin engine.",
    bikeImage: FatBoy,
  },
  {
    id: 3,
    modelName: "Harley-Davidson Iron 883",
    modelDes:
      "Compact, blacked-out Sportster built for an aggressive city riding stance.",
    bikeImage: Iron883,
  },
  {
    id: 4,
    modelName: "Harley-Davidson Road King",
    modelDes:
      "Classic touring motorcycle with a timeless design and comfortable long-distance performance.",
    bikeImage: glide,
  },
  {
    id: 5,
    modelName: "Harley-Davidson Road Glide",
    modelDes:
      "Touring bike featuring a shark-nose fairing and premium comfort for highway rides.",
    bikeImage: glide,
  },
  {
    id: 6,
    modelName: "Harley-Davidson Electra Glide",
    modelDes:
      "Luxury touring motorcycle equipped with advanced technology and rider comfort.",
    bikeImage: glide,
  },
  {
    id: 7,
    modelName: "Harley-Davidson Heritage Classic",
    modelDes:
      "Vintage-inspired cruiser blending classic styling with modern performance.",
    bikeImage: FatBoy,
  },
  {
    id: 8,
    modelName: "Harley-Davidson Softail Standard",
    modelDes:
      "Minimalist cruiser offering a smooth ride and customizable styling.",
    bikeImage: FatBoy,
  },
  {
    id: 9,
    modelName: "Harley-Davidson Breakout",
    modelDes: "Long and muscular cruiser designed for bold road presence.",
    bikeImage: FatBoy,
  },
  {
    id: 10,
    modelName: "Harley-Davidson Low Rider S",
    modelDes:
      "Performance-focused cruiser with aggressive styling and strong torque.",
    bikeImage: Iron883,
  },
  {
    id: 11,
    modelName: "Harley-Davidson Low Rider ST",
    modelDes:
      "Sport-touring motorcycle built for speed and long-distance rides.",
    bikeImage: Iron883,
  },
  {
    id: 12,
    modelName: "Harley-Davidson Sportster S",
    modelDes:
      "Modern performance cruiser powered by the Revolution Max engine.",
    bikeImage: Iron883,
  },
  {
    id: 13,
    modelName: "Harley-Davidson Nightster",
    modelDes: "Lightweight cruiser with modern technology and sporty handling.",
    bikeImage: Iron883,
  },
  {
    id: 14,
    modelName: "Harley-Davidson Forty-Eight",
    modelDes: "Iconic bobber-inspired motorcycle with a chunky front tire.",
    bikeImage: FatBoy,
  },
  {
    id: 15,
    modelName: "Harley-Davidson Street Bob",
    modelDes:
      "Simple, blacked-out cruiser offering authentic Harley performance.",
    bikeImage: FatBoy,
  },
  {
    id: 16,
    modelName: "Harley-Davidson Fat Bob",
    modelDes:
      "Aggressive cruiser featuring dual headlights and muscular styling.",
    bikeImage: FatBoy,
  },
  {
    id: 17,
    modelName: "Harley-Davidson Pan America 1250",
    modelDes:
      "Adventure touring motorcycle built for on-road and off-road exploration.",
    bikeImage: glide,
  },
  {
    id: 18,
    modelName: "Harley-Davidson Pan America Special",
    modelDes: "Premium adventure motorcycle equipped with advanced rider aids.",
    bikeImage: glide,
  },
  {
    id: 19,
    modelName: "Harley-Davidson Night Rod",
    modelDes:
      "Power cruiser combining unique styling with impressive acceleration.",
    bikeImage: Iron883,
  },
  {
    id: 20,
    modelName: "Harley-Davidson V-Rod",
    modelDes: "High-performance cruiser powered by a liquid-cooled engine.",
    bikeImage: Iron883,
  },
  {
    id: 21,
    modelName: "Harley-Davidson SuperLow",
    modelDes: "Comfortable cruiser designed for confidence and easy handling.",
    bikeImage: Iron883,
  },
  {
    id: 22,
    modelName: "Harley-Davidson Street 750",
    modelDes: "Urban cruiser ideal for city commuting and daily rides.",
    bikeImage: Iron883,
  },
  {
    id: 23,
    modelName: "Harley-Davidson Street Rod",
    modelDes: "Sporty street bike with responsive handling and bold styling.",
    bikeImage: Iron883,
  },
  {
    id: 24,
    modelName: "Harley-Davidson XR1200",
    modelDes: "Performance-oriented motorcycle inspired by flat-track racing.",
    bikeImage: Iron883,
  },
  {
    id: 25,
    modelName: "Harley-Davidson Ultra Limited",
    modelDes: "Premium touring motorcycle packed with luxury features.",
    bikeImage: glide,
  },
  {
    id: 26,
    modelName: "Harley-Davidson CVO Street Glide",
    modelDes: "Exclusive custom touring motorcycle with premium finishes.",
    bikeImage: glide,
  },
  {
    id: 27,
    modelName: "Harley-Davidson CVO Road Glide",
    modelDes:
      "Top-tier touring bike featuring powerful performance and comfort.",
    bikeImage: glide,
  },
  {
    id: 28,
    modelName: "Harley-Davidson CVO Limited",
    modelDes: "Luxury touring motorcycle built for ultimate road trips.",
    bikeImage: glide,
  },
  {
    id: 29,
    modelName: "Harley-Davidson Deluxe",
    modelDes: "Classic cruiser with chrome accents and nostalgic styling.",
    bikeImage: FatBoy,
  },
  {
    id: 30,
    modelName: "Harley-Davidson Softail Slim",
    modelDes: "Bobber-inspired motorcycle with stripped-down styling.",
    bikeImage: FatBoy,
  },
  {
    id: 31,
    modelName: "Harley-Davidson Cross Bones",
    modelDes: "Vintage-inspired softail with springer front suspension.",
    bikeImage: FatBoy,
  },
  {
    id: 32,
    modelName: "Harley-Davidson Rocker C",
    modelDes: "Custom cruiser with hidden rear suspension and bold design.",
    bikeImage: FatBoy,
  },
  {
    id: 33,
    modelName: "Harley-Davidson Dyna Wide Glide",
    modelDes: "Chopper-inspired motorcycle with relaxed riding ergonomics.",
    bikeImage: FatBoy,
  },
  {
    id: 34,
    modelName: "Harley-Davidson Super Glide",
    modelDes: "Versatile cruiser balancing comfort and performance.",
    bikeImage: FatBoy,
  },
  {
    id: 35,
    modelName: "Harley-Davidson Switchback",
    modelDes: "Convertible touring cruiser with detachable saddlebags.",
    bikeImage: glide,
  },
  {
    id: 36,
    modelName: "Harley-Davidson Wide Glide",
    modelDes: "Long-fork cruiser with classic Harley-Davidson styling.",
    bikeImage: FatBoy,
  },
  {
    id: 37,
    modelName: "Harley-Davidson Blackline",
    modelDes: "Minimalist softail offering clean lines and classic looks.",
    bikeImage: FatBoy,
  },
  {
    id: 38,
    modelName: "Harley-Davidson Night Train",
    modelDes: "Dark-themed cruiser built with aggressive styling.",
    bikeImage: FatBoy,
  },
  {
    id: 39,
    modelName: "Harley-Davidson Fat Boy Lo",
    modelDes: "Lower seat height cruiser delivering comfort and style.",
    bikeImage: FatBoy,
  },
  {
    id: 40,
    modelName: "Harley-Davidson Softail Custom",
    modelDes: "Classic cruiser designed for relaxed highway cruising.",
    bikeImage: FatBoy,
  },
  {
    id: 41,
    modelName: "Harley-Davidson Roadster",
    modelDes: "Sportster-based motorcycle offering agile city performance.",
    bikeImage: Iron883,
  },
  {
    id: 42,
    modelName: "Harley-Davidson 1200 Custom",
    modelDes: "Stylish cruiser with chrome finishes and smooth power delivery.",
    bikeImage: Iron883,
  },
  {
    id: 43,
    modelName: "Harley-Davidson 1200 Nightster",
    modelDes: "Blacked-out Sportster combining style and performance.",
    bikeImage: Iron883,
  },
  {
    id: 44,
    modelName: "Harley-Davidson Seventy-Two",
    modelDes: "Retro chopper-inspired motorcycle with ape-hanger handlebars.",
    bikeImage: Iron883,
  },
  {
    id: 45,
    modelName: "Harley-Davidson Super Glide Custom",
    modelDes: "Cruiser blending classic Harley styling with touring comfort.",
    bikeImage: FatBoy,
  },
  {
    id: 46,
    modelName: "Harley-Davidson FXDR 114",
    modelDes: "Power cruiser designed for speed and aggressive performance.",
    bikeImage: FatBoy,
  },
  {
    id: 47,
    modelName: "Harley-Davidson LiveWire ONE",
    modelDes: "Electric street bike built for modern urban riding.",
    bikeImage: glide,
  },
  {
    id: 48,
    modelName: "Harley-Davidson Hydra-Glide",
    modelDes: "Historic touring motorcycle known for its iconic design.",
    bikeImage: glide,
  },
  {
    id: 49,
    modelName: "Harley-Davidson Knucklehead",
    modelDes:
      "Legendary motorcycle that introduced the overhead-valve V-twin engine.",
    bikeImage: Iron883,
  },
  {
    id: 50,
    modelName: "Harley-Davidson Panhead",
    modelDes: "Classic Harley model celebrated for its timeless engine design.",
    bikeImage: Iron883,
  },
];

export default Bikes;
