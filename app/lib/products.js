export const products = [
  {
    slug: "rolex-submariner",
    title: "Rolex Submariner",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa",
    price: "$1299",
    description:
      "Premium diving watch with timeless elegance.",
  },
  {
    slug: "omega-speedmaster",
    title: "Omega Speedmaster",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
    price: "$1499",
    description:
      "Iconic chronograph built for precision.",
  },
  {
    slug: "tag-heuer-carrera",
    title: "Tag Heuer Carrera",
    image:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56",
    price: "$1199",
    description:
      "Modern luxury with racing inspiration.",
  },
  {
    slug: "patek-philippe-nautilus",
    title: "Patek Philippe Nautilus",
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3",
    price: "$2499",
    description:
      "Sophisticated craftsmanship for collectors.",
  },
  {
    slug: "audemars-piguet-royal-oak",
    title: "Audemars Piguet Royal Oak",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d",
    price: "$2799",
    description:
      "Bold luxury watch with iconic design.",
  },
  {
    slug: "cartier-santos",
    title: "Cartier Santos",
    image:
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade",
    price: "$1399",
    description:
      "Elegant square dial with classic aesthetics.",
  },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
