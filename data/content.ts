import { siteConfig } from '@/config/site';

export const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Chef', href: '#chef' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
  { label: 'FAQ', href: '#faq' }
] as const;

export const heroStats = [
  { value: 2, label: 'Premium locations', suffix: '' },
  { value: 40, label: 'Seafood signatures', suffix: '+' },
  { value: 4.9, label: 'Guest rating', suffix: '' }
] as const;

export const aboutBullets = [
  'Fresh seafood prepared daily with a focus on consistency and flavor',
  'Signature sauces, clean plating, and a menu designed for sharing',
  'Polished service for dates, family dinners, and business meals',
  'A coastal dining identity that feels premium without feeling distant'
] as const;

export const specialHighlights = [
  'Hand-selected daily catch',
  'House-made sauces and bright citrus finishes',
  'Elegant plating with generous portions',
  'Designed for memorable celebrations and everyday dining'
] as const;

export const whyChooseUs = [
  { title: 'Fresh Daily', description: 'Prepared each day for dependable taste and texture.', icon: 'sparkles' },
  { title: 'Signature Sauces', description: 'Balanced, house-made sauces that lift every plate.', icon: 'diamond' },
  { title: 'Fast Service', description: 'Efficient kitchen flow without losing the premium feel.', icon: 'timer' },
  { title: 'Family Friendly', description: 'A welcoming dining room for groups, couples, and families.', icon: 'users' },
  { title: 'Seasonal Ingredients', description: 'Bright herbs, citrus, and fresh sides that keep the menu lively.', icon: 'leaf' },
  { title: 'Trusted Choice', description: 'A polished seafood experience built to earn repeat visits.', icon: 'award' }
] as const;

export const testimonials = [
  {
    name: 'Nour',
    role: 'La Marsa guest',
    quote: 'The seafood felt genuinely fresh, the plating was elegant, and the service was smooth from start to finish.',
    rating: 5,
    image: '/images/gallery/oysters-lemon.jpg'
  },
  {
    name: 'Aymen',
    role: 'Regular visitor',
    quote: 'Shrimp Time balances premium quality with a welcoming atmosphere. The bouilli is the reason I keep coming back.',
    rating: 5,
    image: '/images/gallery/grilled-shrimp-lime.jpg'
  },
  {
    name: 'Meriem',
    role: 'Weekend dinner',
    quote: 'It feels like a destination restaurant from the moment you walk in. Beautiful space, clean flavors, strong value.',
    rating: 5,
    image: '/images/gallery/seafood-pasta.jpg'
  }
] as const;

export const faqs = [
  {
    question: 'Do you take reservations?',
    answer: 'Yes. Reservations can be made by phone, WhatsApp, or the contact form on this page.'
  },
  {
    question: 'Do you offer dine-in and takeout?',
    answer: 'Yes. The restaurant is designed for both an elevated dine-in experience and easy takeaway.'
  },
  {
    question: 'Are the seafood dishes prepared daily?',
    answer: 'Fresh seafood is prepared daily whenever possible, with a kitchen workflow built around fast turnover and quality control.'
  },
  {
    question: 'Is the menu suitable for families?',
    answer: 'Yes. Several dishes are family-friendly, including lighter portions and kid-friendly fried items.'
  }
] as const;

export const galleryImages = [
  { src: '/images/gallery/grilled-shrimp-lime.jpg', alt: 'Grilled shrimp with lime and herbs' },
  { src: '/images/gallery/oysters-lemon.jpg', alt: 'Fresh oysters served with lemon' },
  { src: '/images/gallery/mussels-bread.jpg', alt: 'Mussels with bread and sauce' },
  { src: '/images/gallery/seafood-display.jpg', alt: 'Premium seafood display on ice' },
  { src: '/images/gallery/seafood-pasta.jpg', alt: 'Seafood pasta plated for service' },
  { src: '/images/gallery/shrimp-sushi.jpg', alt: 'Shrimp sushi close-up' },
  { src: '/images/gallery/seafood-market.jpg', alt: 'Fresh seafood at market counter' },
  { src: '/images/menu/oyster-table.jpg', alt: 'Elegant oyster table setting' },
  { src: '/images/menu/grilled-fish.jpg', alt: 'Grilled fish with vegetables' },
  { src: siteConfig.images.hero, alt: 'Signature seafood platter' },
  { src: siteConfig.images.about, alt: 'Seafood restaurant interior' },
  { src: siteConfig.images.chef, alt: 'Chef plating seafood in the kitchen' }
] as const;

export const instagramPosts = [
  '/images/gallery/seafood-display.jpg',
  '/images/gallery/grilled-shrimp-lime.jpg',
  '/images/gallery/oysters-lemon.jpg',
  '/images/gallery/seafood-pasta.jpg'
] as const;

export const locations = siteConfig.locations;
