import type { Role } from './types';

export const ASSET = {
  logo: '/assets/brand/steakz-logo.png',
  hero: '/assets/brand/hero-steak.jpg',
  flames: '/assets/brand/flames-band.jpg',
  interior: '/assets/brand/interior.jpg',
  chef: '/assets/brand/chef-grill.jpg',
  dryAging: '/assets/brand/dry-aging.jpg',
  bar: '/assets/brand/bar-wine.jpg',
  service: '/assets/brand/service.jpg',
  texture: '/assets/brand/texture-sizzle.jpg',
  branchManchester: '/assets/brand/branch-manchester.jpg',
  branchLeeds: '/assets/brand/branch-leeds.jpg',
} as const;

export const CUTOUT = {
  salt: '/assets/cutouts/salt.png',
  fork: '/assets/cutouts/fork.png',
  knife: '/assets/cutouts/knife.png',
  spoon: '/assets/cutouts/spoon.png',
  plate: '/assets/cutouts/plate.png',
  rosemary: '/assets/cutouts/rosemary.png',
  steak: '/assets/cutouts/steak.png',
  garlic: '/assets/cutouts/garlic.png',
  peppercorns: '/assets/cutouts/peppercorns.png',
  chili: '/assets/cutouts/chili.png',
  tomatoes: '/assets/cutouts/tomatoes.png',
  wine: '/assets/cutouts/wine.png',
  flame: '/assets/cutouts/flame.png',
  lemon: '/assets/cutouts/lemon.png',
  butter: '/assets/cutouts/butter.png',
  thyme: '/assets/cutouts/thyme.png',
  parsley: '/assets/cutouts/parsley.png',
  mushroom: '/assets/cutouts/mushroom.png',
  onion: '/assets/cutouts/onion.png',
  cheese: '/assets/cutouts/cheese.png',
  bacon: '/assets/cutouts/bacon.png',
  bun: '/assets/cutouts/bun.png',
  fries: '/assets/cutouts/fries.png',
  broccoli: '/assets/cutouts/broccoli.png',
  whisky: '/assets/cutouts/whisky.png',
  // Dedicated burger-assembly layers (exploded-view cutouts)
  bPatty: '/assets/cutouts/burger-patty.png',
  bCheese: '/assets/cutouts/burger-cheese.png',
  bBacon: '/assets/cutouts/burger-bacon.png',
  bLettuce: '/assets/cutouts/burger-lettuce.png',
  bTomato: '/assets/cutouts/burger-tomato.png',
  bOnion: '/assets/cutouts/burger-onion.png',
  bBunTop: '/assets/cutouts/burger-bun-top.png',
  bBunBottom: '/assets/cutouts/burger-bun-bottom.png',
  bPlate: '/assets/cutouts/burger-plate.png',
  bComplete: '/assets/cutouts/burger-complete.png',
} as const;

export const DISH_IMG: Record<string, string> = {
  'ribeye.jpg': '/assets/dishes/ribeye.jpg',
  'filet-mignon.jpg': '/assets/dishes/filet-mignon.jpg',
  'burger.jpg': '/assets/dishes/burger.jpg',
  'prawns.jpg': '/assets/dishes/prawns.jpg',
  'truffle-fries.jpg': '/assets/dishes/truffle-fries.jpg',
  'lava-cake.jpg': '/assets/dishes/lava-cake.jpg',
};

/** Resolve a MenuItem.image filename to a public URL (with a graceful fallback). */
export function dishImage(image: string | null | undefined): string {
  if (!image) return ASSET.texture;
  return DISH_IMG[image] ?? `/assets/dishes/${image}`;
}

export const ROLE_META: Record<Role, { label: string; blurb: string }> = {
  ADMIN: { label: 'Administrator', blurb: 'Full control across the whole chain' },
  HQ_MANAGER: { label: 'HQ Manager', blurb: 'Chain-wide analytics & oversight' },
  BRANCH_MANAGER: { label: 'Branch Manager', blurb: 'Run your branch end to end' },
  CHEF: { label: 'Head Chef', blurb: 'The kitchen pass' },
  CASHIER: { label: 'Cashier', blurb: 'Take payments at the till' },
  WAITER: { label: 'Waiter', blurb: 'Take orders on the floor' },
  DELIVERY: { label: 'Delivery Driver', blurb: 'Your delivery runs' },
  CUSTOMER: { label: 'Guest', blurb: 'Order from your favourite branch' },
};

export const GBP = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
