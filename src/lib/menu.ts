/** Curated signature dishes for the public marketing site (mirrors the seeded menu). */
export interface SignatureDish {
  name: string;
  price: number;
  category: string;
  image: string;
  desc: string;
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    name: 'Dry-Aged Ribeye',
    price: 32,
    category: 'Steaks',
    image: '/assets/dishes/ribeye.jpg',
    desc: '28-day dry-aged, flame-seared, finished with bone-marrow herb butter.',
  },
  {
    name: 'Filet Mignon',
    price: 36.5,
    category: 'Steaks',
    image: '/assets/dishes/filet-mignon.jpg',
    desc: 'Butter-tender tenderloin, red-wine peppercorn jus, truffle mash.',
  },
  {
    name: 'Steakz Signature Burger',
    price: 16,
    category: 'Burgers',
    image: '/assets/dishes/burger.jpg',
    desc: 'Aged cheddar, caramelised onion, brioche & hand-cut fries.',
  },
  {
    name: 'Garlic Butter King Prawns',
    price: 14.5,
    category: 'Seafood',
    image: '/assets/dishes/prawns.jpg',
    desc: 'Charred jumbo prawns swimming in garlic herb butter.',
  },
  {
    name: 'Truffle Parmesan Fries',
    price: 7.5,
    category: 'Sides',
    image: '/assets/dishes/truffle-fries.jpg',
    desc: 'Hand-cut, truffle oil, aged parmesan, smoked aioli.',
  },
  {
    name: 'Molten Chocolate Cake',
    price: 8.5,
    category: 'Desserts',
    image: '/assets/dishes/lava-cake.jpg',
    desc: 'Gooey chocolate fondant, vanilla bean ice cream, raspberries.',
  },
];
