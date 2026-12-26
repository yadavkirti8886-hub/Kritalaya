const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// ---------------------------------------------------------------------------
// Template engine
// ---------------------------------------------------------------------------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ---------------------------------------------------------------------------
// Static assets
// ---------------------------------------------------------------------------
app.use(express.static(path.join(__dirname, 'public')));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

// ---------------------------------------------------------------------------
// Data (in-memory, no database)
// -------------------------------------------------------------------------//

const categories = [
  {
    name: 'Handcrafted Jewellery',
    slug: 'jewellery',
    description: 'Meenakari, lac & ghungroo pieces',
    image: '/images/cat-jewellery.jpg',
    alt: 'Indian handcrafted jewellery'
  },
  {
    name: 'Handwoven Textiles',
    slug: 'textiles',
    description: 'Ajrakh, block print & handloom',
    image: '/images/cat-textiles.jpg',
    alt: 'Handwoven Indian textiles'
  },
  {
    name: 'Home & Gifting',
    slug: 'home-gifting',
    description: 'Brass, clay & small-batch d\u00e9cor',
    image: '/images/cat-home.jpg',
    alt: 'Home and gifting decor'
  }
];

const products = [
  {
    name: 'Meenakari Earrings',
    craft: 'Meenakari',
    cluster: 'Jaipur',
    price: 649,
    mrp: 899,
    slug: 'meenakari-earrings',
    image: '/images/p-meenakari.jpg',
    alt: 'Handcrafted Meenakari earrings'
  },
  {
    name: 'Ajrakh Stole',
    craft: 'Ajrakh',
    cluster: 'Kutch',
    price: 1299,
    mrp: 1799,
    slug: 'ajrakh-stole',
    image: '/images/p-ajrakh.jpg',
    alt: 'Handwoven Ajrakh stole'
  },
  {
    name: 'Brass Diya Set',
    craft: 'Brasswork',
    cluster: 'Moradabad',
    price: 549,
    mrp: 749,
    slug: 'brass-diya-set',
    image: '/images/p-diya.jpg',
    alt: 'Brass diya set'
  }
];

const navigation = [
  { label: 'Shop', href: '/shop' },
  { label: 'Jewellery', href: '/collections/jewellery' },
  { label: 'Textiles', href: '/collections/textiles' },
  { label: 'Home & Gifting', href: '/collections/home-gifting' },
  { label: 'Our Artisans', href: '/artisans' },
  { label: 'About', href: '/about' }
];

const promiseItems = [
  {
    title: 'Direct from Artisans',
    description: 'Sourced closer to the hands that make them.'
  },
  {
    title: 'Small Batches',
    description: 'Thoughtful quantities, chosen with care.'
  },
  {
    title: 'Craft Named',
    description: 'Know the craft and cluster behind each piece.'
  },
  {
    title: 'Made by Hand',
    description: 'Celebrating the skill in every detail.'
  }
];

const trustItems = [
  {
    title: 'Delivered with care',
    description: 'Thoughtfully packed for its journey to your home.'
  },
  {
    title: 'Prepaid preferred',
    description: 'Prepaid orders are processed faster.'
  },
  {
    title: 'Real reviews',
    description: 'Honest customer feedback, never invented.'
  }
];

const footerNavGroups = [
  {
    heading: 'Shop',
    links: [
      { label: 'Shop All', href: '/shop' },
      { label: 'Jewellery', href: '/collections/jewellery' },
      { label: 'Textiles', href: '/collections/textiles' },
      { label: 'Home & Gifting', href: '/collections/home-gifting' }
    ]
  },
  {
    heading: 'Help',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Track Order', href: '/track-order' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
      { label: 'Returns & Refunds', href: '/returns-refunds' }
    ]
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Our Artisans', href: '/artisans' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy-policy' }
    ]
  }
];

const currentYear = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Placeholder page helper (future development milestones)
// ---------------------------------------------------------------------------
function renderPlaceholder(res, title, message) {
  res.render('placeholder', { title, message, currentYear });
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Kritalaya',
    categories,
    products,
    navigation,
    promiseItems,
    trustItems,
    footerNavGroups,
    currentYear,
    formatPrice
  });
});

app.get('/shop', (req, res) => {
  renderPlaceholder(res, 'Shop All', 'The full shop catalogue is being prepared for a future development milestone. Browse the collections above or return to the homepage.');
});

app.get('/collections/:slug', (req, res) => {
  renderPlaceholder(res, 'Collection', `The ${req.params.slug} collection page is being prepared for a future development milestone.`);
});

app.get('/products/:slug', (req, res) => {
  renderPlaceholder(res, 'Product', `The product page for "${req.params.slug}" is being prepared for a future development milestone.`);
});

app.get('/about', (req, res) => {
  renderPlaceholder(res, 'About Kritalaya', 'The About page is being prepared for a future development milestone.');
});

app.get('/artisans', (req, res) => {
  renderPlaceholder(res, 'Our Artisans', 'The Our Artisans page is being prepared for a future development milestone.');
});

app.get('/contact', (req, res) => {
  renderPlaceholder(res, 'Contact', 'The Contact page is being prepared for a future development milestone.');
});

app.get('/faq', (req, res) => {
  renderPlaceholder(res, 'FAQ', 'The FAQ page is being prepared for a future development milestone.');
});

app.get('/cart', (req, res) => {
  renderPlaceholder(res, 'Your Cart', 'The shopping cart is being prepared for a future development milestone.');
});

app.get('/stories/:slug', (req, res) => {
  renderPlaceholder(res, 'Craft Story', `The craft story "${req.params.slug}" is being prepared for a future development milestone.`);
});

app.get('/track-order', (req, res) => {
  renderPlaceholder(res, 'Track Order', 'The order tracking page is being prepared for a future development milestone.');
});

app.get('/shipping-policy', (req, res) => {
  renderPlaceholder(res, 'Shipping Policy', 'The shipping policy page is being prepared for a future development milestone.');
});

app.get('/returns-refunds', (req, res) => {
  renderPlaceholder(res, 'Returns & Refunds', 'The returns & refunds page is being prepared for a future development milestone.');
});

app.get('/privacy-policy', (req, res) => {
  renderPlaceholder(res, 'Privacy Policy', 'The privacy policy page is being prepared for a future development milestone.');
});

app.get('/terms-and-conditions', (req, res) => {
  renderPlaceholder(res, 'Terms & Conditions', 'The terms & conditions page is being prepared for a future development milestone.');
});

// ---------------------------------------------------------------------------
// 404 handler
// ---------------------------------------------------------------------------
app.use((req, res) => {
  res.status(404).render('placeholder', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.'
  });
});

// ---------------------------------------------------------------------------
// Start server (local development only)
// ---------------------------------------------------------------------------
if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`KRITALAYA server running at http://${HOST}:${PORT}`);
  });
}

// ---------------------------------------------------------------------------
// Export app for Vercel
// ---------------------------------------------------------------------------
module.exports = app;
