import klocheImg from '../assets/images/kloche_mockup_1781862198337.jpg';
import jHermesImg from '../assets/images/j_hermes_mockup_1781862214892.jpg';
import sunshineImg from '../assets/images/sunshine_mockup_1781862229018.jpg';

export interface Project {
  id: number;
  name: string;
  category: string;
  description: string;
  url: string;
  tags: string[];
  image: string;
  imageAlt: string;
  align: 'left' | 'right';
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Kloche Interiors",
    category: "INTERIOR DESIGN · NAIROBI",
    description: "Luxury interior design studio on Karuna Road. Full-stack React site with Supabase backend, Resend email, and a dark green premium aesthetic.",
    url: "https://klocheinteriordesign.vercel.app/",
    tags: ["React", "Tailwind", "Supabase", "Resend", "Vercel"],
    image: klocheImg,
    imageAlt: "Kloche Interiors website — luxury interior design Nairobi",
    align: "left"
  },
  {
    id: 2,
    name: "J. Hermés Interiors",
    category: "LUXURY FURNITURE · NAIROBI",
    description: "European furniture importer. Dark luxury aesthetic with animated ticker strip, Cinzel typography, and gold palette from client logo.",
    url: "https://j-interiors.vercel.app/",
    tags: ["React", "Tailwind", "Framer Motion", "Vercel"],
    image: jHermesImg,
    imageAlt: "J Hermes Interiors website — European furniture Nairobi",
    align: "right"
  },
  {
    id: 3,
    name: "Sunshine Traders",
    category: "SECURITY HARDWARE · E-COMMERCE",
    description: "Security hardware e-commerce with product catalogue, category navigation, WhatsApp cart, and search. Built for high-volume product browsing.",
    url: "https://sunshinetraders.co.ke/",
    tags: ["React", "Tailwind", "E-Commerce", "WhatsApp Integration"],
    image: sunshineImg,
    imageAlt: "Sunshine Traders website — security hardware Nairobi",
    align: "left"
  }
];
