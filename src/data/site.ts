export type MenuCategory = {
  slug: string;
  title: string;
  href: string;
  summary: string;
  blurb: string;
  serviceNote: string;
  sampleItems: string[];
};

export const menuCategories: MenuCategory[] = [
  {
    slug: 'breakfast',
    title: 'Breakfast',
    href: '/menu/breakfast/',
    summary: 'Fresh starts for meetings, brunches, and early celebrations.',
    blurb:
      'Balanced breakfast options designed for office drop-offs, brunch events, and relaxed morning gatherings.',
    serviceNote: 'Available as buffet, boxed breakfast, or plated brunch service.',
    sampleItems: [
      'Breakfast burritos and wraps',
      'Seasonal fruit and yogurt parfaits',
      'Pastries, muffins, and sweet breads',
      'Coffee, juice, and beverage service',
    ],
  },
  {
    slug: 'hors-doeuvres',
    title: "Hors d'oeuvres",
    href: '/menu/hors-doeuvres/',
    summary: 'Bite-sized starters for cocktail hours and elegant receptions.',
    blurb:
      'Passed and displayed appetizers that keep guests mingling while adding a polished first impression.',
    serviceNote: 'Ideal for cocktail parties, wedding receptions, and networking events.',
    sampleItems: [
      'Stuffed mushrooms and savory tartlets',
      'Mini skewers and grilled bites',
      'Cheese, fruit, and charcuterie displays',
      'Seasonal vegetarian appetizer options',
    ],
  },
  {
    slug: 'live-station',
    title: 'Live Station',
    href: '/menu/live-station/',
    summary: 'Interactive chef-led stations that bring energy to the room.',
    blurb:
      'Live-action service that gives guests a memorable experience and a made-to-order feel.',
    serviceNote: 'Best for larger guest counts and high-impact event moments.',
    sampleItems: [
      'Chef-carved meats and carving stations',
      'Pasta or saute stations',
      'Taco, slider, or street-food stations',
      'Dessert finishing and custom garnish stations',
    ],
  },
  {
    slug: 'entrees',
    title: 'Entrees & Sides',
    href: '/menu/entrees/',
    summary: 'Comforting main courses and polished plated or buffet service.',
    blurb:
      'Flexible entree packages for weddings, corporate lunches, private dinners, and family celebrations.',
    serviceNote: 'Menus can be customized around guest count, dietary needs, and service style.',
    sampleItems: [
      'Roasted chicken, beef, seafood, or vegetarian mains',
      'Rice, potatoes, pasta, and seasonal vegetable sides',
      'Buffet and plated service options',
      'Family-style packages for private events',
    ],
  },
  {
    slug: 'soups-salads',
    title: 'Soups & Salads',
    href: '/menu/soups-salads/',
    summary: 'Fresh starters and lighter additions to round out the meal.',
    blurb:
      'Soups and salads that work as first courses, luncheon centerpieces, or add-ons to larger menus.',
    serviceNote: 'Great for office lunches, bridal events, and multi-course dinners.',
    sampleItems: [
      'Garden and specialty salads',
      'Pasta and grain salad options',
      'Seasonal soup selections',
      'Individually portioned or buffet presentation',
    ],
  },
  {
    slug: 'desserts',
    title: 'Desserts',
    href: '/menu/desserts/',
    summary: 'Sweet finishes that leave a lasting impression.',
    blurb:
      'Dessert displays and plated sweets designed to match casual celebrations and upscale events alike.',
    serviceNote: 'Perfect for dessert tables, showers, weddings, and corporate celebrations.',
    sampleItems: [
      'Mini desserts and assorted bars',
      'Cakes, cupcakes, and celebration sweets',
      'Cookies, brownies, and pastries',
      'Custom dessert displays and styling',
    ],
  },
];

export const eventTypes = [
  'Weddings and receptions',
  'Corporate lunches and client events',
  'Private dinners and birthdays',
  'Holiday parties and family celebrations',
];

export const planningSteps = [
  {
    title: 'Tell us about your event',
    description: 'Share your date, guest count, venue, and the kind of service you want.',
  },
  {
    title: 'Build the right menu',
    description: 'We help shape a menu that matches your style, budget, and dietary needs.',
  },
  {
    title: 'Enjoy a stress-free day',
    description: 'Our team handles the food service details so you can focus on your guests.',
  },
];

export const testimonials = [
  {
    quote:
      'Professional, flexible, and easy to work with. The food presentation made our event feel elevated without going over budget.',
    author: 'Corporate client',
  },
  {
    quote:
      'The team took so much stress off our shoulders. Guests kept coming back for seconds and asking who catered the event.',
    author: 'Private event host',
  },
  {
    quote:
      'Beautiful setup, friendly service, and menu options that worked for everyone in our group.',
    author: 'Celebration client',
  },
];

export const galleryCollections = [
  {
    title: 'Buffet Presentations',
    description: 'Warmers, platters, and buffet styling for larger events and family-style service.',
  },
  {
    title: 'Chef Creations',
    description: 'Signature dishes, dessert displays, and close-up food photography for featured items.',
  },
  {
    title: 'Event Moments',
    description: 'Weddings, private parties, and corporate gatherings that show the full guest experience.',
  },
];
