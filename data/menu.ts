const menuImages = [
  '/images/menu/grilled-fish.jpg',
  '/images/gallery/oysters-lemon.jpg',
  '/images/gallery/grilled-shrimp-lime.jpg',
  '/images/gallery/mussels-bread.jpg',
  '/images/gallery/seafood-display.jpg',
  '/images/gallery/seafood-pasta.jpg',
  '/images/gallery/shrimp-sushi.jpg',
  '/images/gallery/seafood-market.jpg',
  '/images/hero/hero-seafood-platter.jpg',
  '/images/chef/chef-plating-seafood.jpg'
] as const;

const pickImage = (index: number) => menuImages[index % menuImages.length];

export const menuSections = [
  {
    id: 'bouilli',
    title: 'Bouilli',
    subtitle: 'Traditional seafood boils served with rice, salad, and the house finish.',
    items: [
      {
        name: 'Crevettes - 12 pieces',
        description: 'Twelve shrimps served with rice, salad, and signature sauce.',
        price: '49 DT',
        image: pickImage(0)
      },
      {
        name: 'Crevettes - 6 pieces',
        description: 'A lighter portion with rice, salad, and a clean citrus finish.',
        price: '29 DT',
        image: pickImage(1)
      },
      {
        name: 'Moules',
        description: 'Mussels prepared in a delicate seafood broth with herbs.',
        price: '25 DT',
        image: pickImage(2)
      },
      {
        name: 'Crabe',
        description: 'Crab with house butter, herbs, rice, and salad.',
        price: '25 DT',
        image: pickImage(3)
      },
      {
        name: 'Assortiment de Fruits de Mer',
        description: 'Shrimps, crab, mussels, calamari, rice, and salad.',
        price: '82 DT',
        image: pickImage(4)
      },
      {
        name: 'Langoustes',
        description: 'Langoustes served with rice, salad, and signature sauce.',
        price: '140 DT',
        image: pickImage(5)
      },
      {
        name: 'Plateau Signature',
        description: 'A large seafood assortment for sharing with the table.',
        price: '270 DT',
        image: pickImage(6)
      }
    ]
  },
  {
    id: 'fried',
    title: 'Sélection Frite',
    subtitle: 'Golden, crisp, and finished with the same attention as the main plates.',
    items: [
      { name: 'Frites', description: 'Classic fries with sea salt.', price: '6 DT', image: pickImage(7) },
      { name: 'Pommes de Terre Cajun', description: 'Crispy cajun potatoes.', price: '7 DT', image: pickImage(8) },
      { name: 'Filet de Poulet', description: 'Tender chicken fillet.', price: '15 DT', image: pickImage(9) },
      { name: 'Fish and Chips (Kids)', description: 'Child-friendly portion with a lighter fry.', price: '17 DT', image: pickImage(0) },
      { name: 'Calmar', description: 'Crispy calamari rings.', price: '23 DT', image: pickImage(1) },
      { name: 'Crevettes', description: 'Golden fried shrimp.', price: '23 DT', image: pickImage(2) },
      { name: 'Fish and Chips (Adult)', description: 'Adult portion with premium batter.', price: '28 DT', image: pickImage(3) },
      { name: 'Assortiment', description: 'A mixed fried seafood plate with shrimp and fish.', price: '35 DT', image: pickImage(4) },
      { name: 'Crevettes Frites Dynamite', description: 'Ten pieces finished with dynamite sauce.', price: '29 DT', image: pickImage(5) }
    ]
  },
  {
    id: 'extras',
    title: 'Accompagnements & Boissons',
    subtitle: 'Signature sauces, sides, and fresh drinks to complete the table.',
    items: [
      { name: 'Sauce Tartare', description: 'Classic tartare sauce.', price: '3 DT', image: pickImage(6) },
      { name: 'Sauce Dynamite', description: 'Creamy spicy dynamite sauce.', price: '3 DT', image: pickImage(7) },
      { name: 'Sauce Cajun', description: 'Smoky cajun sauce.', price: '3 DT', image: pickImage(8) },
      { name: 'Sauce Citron et Ail', description: 'Bright lemon-garlic sauce.', price: '3 DT', image: pickImage(9) },
      { name: 'Salade', description: 'Fresh salad with seasonal greens.', price: '3.5 DT', image: pickImage(0) },
      { name: 'Riz', description: 'Fluffy rice.', price: '3.5 DT', image: pickImage(1) },
      { name: 'Soupe', description: 'Comforting seafood soup.', price: '12 DT', image: pickImage(2) },
      { name: 'Eau Minérale', description: 'Still mineral water.', price: '1 DT', image: pickImage(3) },
      { name: 'Boissons Gazeuses', description: 'Sparkling soft drinks.', price: '4 DT', image: pickImage(4) },
      { name: 'Citronnade', description: 'Fresh lemonade.', price: '4 DT', image: pickImage(5) }
    ]
  }
] as const;
