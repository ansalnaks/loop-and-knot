// All the words, prices and contact details live here. Replace the [BRACKETS] with your own.

export const BRAND = {
  name: 'Loop & Knot',
  tagline: 'Crochet accessories',
  city: '[YOUR CITY]',
  email: '[YOUR EMAIL]',
  whatsapp: '[YOUR NUMBER]',
  instagram: '[@YOUR_HANDLE]',
};

export const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'craft', label: "How it's made" },
  { id: 'custom', label: 'Colours' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const CATEGORIES = [
  { id: 'scrunchie', label: 'Scrunchies', href: '#shop' },
  { id: 'charm', label: 'Bag Charms', href: '#shop' },
  { id: 'flower', label: 'Flower Clips', href: '#shop' },
  { id: 'tote', label: 'Totes', href: '#shop' },
  { id: 'keychain', label: 'Keychains', href: '#shop' },
  { id: 'amigurumi', label: 'Amigurumi', href: '#shop' },
  { id: 'gift', label: 'Gifts', href: '#contact' },
];

// Caption shown while the teddy is wound. "at" is the scroll progress (0 to 1) where the step begins.
export const STAGES = [
  { at: 0, label: 'Pull the thread' },
  { at: 0.04, label: 'Winding the body' },
  { at: 0.2, label: 'Belly and legs' },
  { at: 0.38, label: 'Shaping the arms' },
  { at: 0.5, label: 'Rounding the head' },
  { at: 0.64, label: 'Ears and snout' },
  { at: 0.8, label: 'Wrapping the scarf' },
  { at: 0.92, label: 'Stitching the face' },
  { at: 0.97, label: 'Meet your teddy' },
];

// "kind" picks the 3D model (see src/three/pieces.js) and the flat illustration (see ProductArt.jsx).
export const PRODUCTS = [
  { id: 'cherry', kind: 0, name: 'Cherry Cloud Scrunchie', note: 'Cotton blend, hand wash', price: '[PRICE]', bg: '#FFD9E6' },
  { id: 'daisy', kind: 1, name: 'Sunny Daisy Clip', note: 'Cotton, spot clean', price: '[PRICE]', bg: '#D5F0E3' },
  { id: 'tote', kind: 2, name: 'Meadow Tote', note: 'Milk cotton, lined', price: '[PRICE]', bg: '#FFEFB8' },
  { id: 'charm', kind: 3, name: 'Berry Bag Charm', note: 'Cotton, brass clasp', price: '[PRICE]', bg: '#E7E0FF' },
  { id: 'apricot', kind: 4, name: 'Apricot Loop Scrunchie', note: 'Cotton blend, hand wash', price: '[PRICE]', bg: '#FFE1C9' },
  { id: 'pouch', kind: 5, name: 'Sky Pouch Keychain', note: 'Cotton, metal ring', price: '[PRICE]', bg: '#D3EEF7' },
];

export const STEPS = [
  { n: '01', title: 'Choose the yarn', text: 'Colour, weight and fibre are matched to what is being made.' },
  { n: '02', title: 'Chain and stitch', text: 'Each piece is worked row by row with a hook, never by machine.' },
  { n: '03', title: 'Shape and join', text: 'Petals, handles and bands are shaped, sewn together and checked.' },
  { n: '04', title: 'Finish and pack', text: 'Ends are woven in, the piece is steamed flat and packed with a care card.' },
];

export const COLLECTIONS = [
  {
    id: 'scrunchie',
    tab: 'Scrunchies',
    title: 'Crochet scrunchies',
    text: 'Soft, stretchy and quick to pull on. Worked in textured stitches that stay plump after washing.',
    points: ['Gentle hold, no hair dent', 'Pick from the colourways below', 'Hand wash, dry flat'],
  },
  {
    id: 'bag',
    tab: 'Totes',
    title: 'Totes and bag charms',
    text: 'Roomy totes for books and errands, plus small charms to clip on a bag.',
    points: ['Dense stitches that keep their shape', 'Secure clasp or sewn handles', 'Spot clean to keep colours bright'],
  },
  {
    id: 'flower',
    tab: 'Flower clips',
    title: 'Flower clips and keychains',
    text: 'Little crocheted blooms with bright centres. Wear one in your hair or hang it on your keys.',
    points: ['Light enough for all-day wear', 'Single flowers or bouquets', 'Great as a small gift'],
  },
];

export const SWATCHES = [
  { name: 'Burnt orange', color: '#BF4A0A' },
  { name: 'Forest', color: '#2F7D5B' },
  { name: 'Marigold', color: '#E8A317' },
  { name: 'Indigo', color: '#5B5BD6' },
  { name: 'Rose', color: '#EC6A9B' },
];

export const REVIEWS = [
  { rating: '[RATING]/5', text: '[Customer review goes here.]', who: '[Customer name], [City]' },
  { rating: '[RATING]/5', text: '[Customer review goes here.]', who: '[Customer name], [City]' },
  { rating: '[RATING]/5', text: '[Customer review goes here.]', who: '[Customer name], [City]' },
];

export const FAQ = [
  { q: 'How long does an order take?', a: 'Ready pieces ship in [X] days. Custom colours take [X] days because each one is made to order.' },
  { q: 'Can I choose my own colours?', a: 'Yes. Pick a colourway from the shop or send us the shades you have in mind and we will crochet it.' },
  { q: 'How do I wash a crochet scrunchie?', a: 'Hand wash in cool water with mild soap, reshape it and dry it flat. Do not wring or tumble dry.' },
  { q: 'Where do you ship?', a: '[Add your shipping areas, rates and delivery times here.]' },
];
