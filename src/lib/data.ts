import { Flame, ScanLine, Factory, ShieldCheck, Wrench } from "lucide-react";
export const services = [
  {
    slug: "powder-coating",
    title: "Electrostatic Powder Coating",
    short: "Durable, flawless finishes engineered for demanding environments.",
    icon: Flame,
    image: "/images/powder-coating.png",
  },
  {
    slug: "laser-cutting",
    title: "Precision Laser Cutting",
    short: "High-speed, fine-tolerance cutting for complex metal components.",
    icon: ScanLine,
    image: "/images/hero-laser.png",
  },
  {
    slug: "metal-fabrication",
    title: "Metal Fabrication",
    short: "From concept to assembly, built with skill and exacting control.",
    icon: Factory,
    image: "/images/metal-fabrication.png",
  },
  {
    slug: "industrial-finishing",
    title: "Industrial Finishing",
    short: "Consistent, production-grade finishing that protects and performs.",
    icon: ShieldCheck,
    image: "/images/finished-parts.png",
  },
  {
    slug: "surface-protection",
    title: "Surface Protection",
    short: "Advanced preparation and coating systems made to last.",
    icon: Wrench,
    image: "/images/powder-coating.png",
  },
];
export const gallery = [
  ["Laser Cutting", "/images/hero-laser.png"],
  ["Fabrication", "/images/metal-fabrication.png"],
  ["Workshop", "/images/finished-parts.png"],
  ["Finished Products", "/images/finished-parts.png"],
  ["Powder Coating", "/images/powder-coating.png"],
] as const;
