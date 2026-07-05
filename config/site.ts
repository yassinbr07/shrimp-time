export const siteConfig = {
  name: 'Shrimp Time',
  shortName: 'Shrimp Time',
  logo: {
    mark: '🦐',
    text: 'Shrimp Time',
    tagline: 'Premium seafood Tunisia'
  },
  url: 'https://shrimptime.tn',
  description:
    'Shrimp Time is a premium seafood restaurant in Tunisia with refined coastal dining, fresh daily catches, signature sauces, and polished service.',
  keywords: [
    'seafood restaurant Tunisia',
    'Shrimp Time',
    'La Marsa restaurant',
    'Laouina restaurant',
    'seafood delivery Tunisia',
    'fine dining Tunisia',
    'seafood menu'
  ],
  contact: {
    phoneDisplay: '+216 98 900 372',
    phoneDigits: '21698900372',
    email: 'reservations@shrimptime.tn',
    address: 'Face a Zephyr, La Marsa, Tunisia'
  },
  socialLinks: {
    instagram: 'https://instagram.com/shrimptime',
    facebook: 'https://facebook.com/shrimptime',
    tiktok: 'https://tiktok.com/@shrimptime'
  },
  whatsapp: {
    number: '21698900372',
    message: 'Hello, I would like to reserve a table at Shrimp Time.'
  },
  openingHours: [
    { label: 'Monday - Thursday', hours: '12:00 PM - 11:00 PM' },
    { label: 'Friday - Sunday', hours: '12:00 PM - 11:30 PM' }
  ],
  locations: [
    {
      name: 'La Marsa',
      address: 'Face a Zephyr, La Marsa, Tunisia',
      mapEmbedUrl: 'https://www.google.com/maps?q=Shrimp%20Time%20La%20Marsa%20Tunisia&output=embed'
    },
    {
      name: 'Laouina',
      address: 'Sous le Centre Medical Aicha, Laouina, Tunisia',
      mapEmbedUrl: 'https://www.google.com/maps?q=Shrimp%20Time%20Laouina%20Tunisia&output=embed'
    }
  ],
  images: {
    hero: '/images/hero/hero-seafood-platter.jpg',
    about: '/images/restaurant/seafood-display-counter.jpg',
    chef: '/images/chef/chef-plating-seafood.jpg',
    socialPreview: '/images/gallery/seafood-display.jpg'
  }
} as const;
