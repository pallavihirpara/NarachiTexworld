import { useEffect, useMemo, useState } from 'react'
import './App.css'

const categories = [
  {
    name: 'Kurti',
    description: 'Everyday elegance, made effortless.',
    subcategories: ['Single Kurti', '2 Piece Set', '3 Piece Set'],
    image: '/kurti/2 piece pair/Women\'s Rayon Embroidered Kurta & Bottom Set (S to 8XL)/WhatsApp Image 2026-11-28 at 3.57.54 PM.jpeg',
  },
  {
    name: 'Saree',
    description: 'A little heirloom magic for every occasion.',
    subcategories: ['Silk Saree', 'Cotton Saree', 'Banarasi Saree', 'Designer Saree', 'Party Wear Saree'],
    image: '/saree/Silk Saree/Rose Silk Soft Silk Saree with Zari Weaving Buttis & Tassels Pallu/WhatsApp Image 2026-11-28 at 2.18.58 PM.jpeg',
  },
  {
    name: 'Lehenga Choli',
    description: 'The art of dressing up, beautifully.',
    subcategories: ['Traditional Lehenga Choli', 'Wedding Lehenga Choli', 'Designer Lehenga Choli', 'Navratri Choli'],
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Royal Pink Frendy Silk Sequins & Thread Embroidered Lehenga Choli Set/WhatsApp Image 2026-11-28 at 3.57.59 PM.jpeg',
  },
]

const products = [
  {
    id: 'single-kurti-gallery',
    title: 'Single Kurti Collection',
    detail: 'Assorted single kurtis · Multiple designs and colours',
    price: 999,
    weight: '—',
    category: 'Kurti',
    subcategory: 'Single Kurti',
    image: '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.01 PM.jpeg',
    images: [
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.01 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.01 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.02 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.02 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.02 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.03 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.03 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.03 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.03 PM (3).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.04 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.04 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.05 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.05 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.05 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.06 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.06 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.06 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.07 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.07 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.07 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.08 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.08 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.08 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.09 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.09 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.09 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.10 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.10 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.10 PM (2).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.11 PM.jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.11 PM (1).jpeg',
      '/kurti/Single Kurti/WhatsApp Image 2026-11-28 at 2.19.11 PM (2).jpeg',
    ],
    badge: '32 styles',
  },
  {
    id: 'rayon-tasar-navratri',
    title: 'Rayon & Tasar Silk Lehenga Choli Set',
    detail: 'Lehenga: 6-meter flair · 41" length · 42" waist · Fully stitched 38" blouse adjustable up to 42" · 2.50 m dupatta',
    price: 4499,
    weight: '1.900 kg',
    category: 'Lehenga Choli',
    subcategory: 'Navratri Choli',
    image: '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.01 PM.jpeg',
    images: [
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.01 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.01 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.02 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.02 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.02 PM (2).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.03 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.03 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.03 PM (2).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.04 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Rayon & Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.04 PM (1).jpeg',
    ],
    badge: 'Navratri special',
  },
  {
    id: 'tasar-navratri',
    title: 'Tasar Silk Lehenga Choli Set',
    detail: 'Printed sparkle and Gamthi work · 3.80-meter flair · 41" length · 42" waist · Fully stitched blouse · 2.50 m dupatta',
    price: 3500,
    weight: '1.100 kg',
    category: 'Lehenga Choli',
    subcategory: 'Navratri Choli',
    image: '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.05 PM.jpeg',
    badge: 'Navratri special',
  },
  {
    id: 'tasar-bandhej-navratri',
    title: 'Tasar Silk Bandhej Print Lehenga Choli Set',
    detail: '4-meter flair · 41" length · 42" waist · Gamthi-work fully stitched blouse · Gotta patti and mirror-work 2.40 m dupatta',
    price: 2400,
    weight: '1 kg',
    category: 'Lehenga Choli',
    subcategory: 'Navratri Choli',
    image: '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.06 PM.jpeg',
    images: [
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.06 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.06 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.06 PM (2).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.07 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.07 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.08 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Tasar Silk Bandhej Print Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.08 PM (1).jpeg',
    ],
    badge: 'Navratri special',
  },
  {
    id: 'vichitra-navratri',
    title: 'Vichitra Silk Lehenga Choli Set',
    detail: 'Mustard yellow and Fenta red · Full-stitched 42" waist, 42" length, 3 m flair · Blouse M-XXL · 2.3 m dupatta',
    price: 1500,
    weight: '850 gm',
    category: 'Lehenga Choli',
    subcategory: 'Navratri Choli',
    image: '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.09 PM.jpeg',
    images: [
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.09 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.09 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.10 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.10 PM (1).jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.11 PM.jpeg',
      '/lehnga-choli/NAVRATRI CHOLI/Vichitra Silk Lehenga Choli Set/WhatsApp Image 2026-11-28 at 5.17.11 PM (1).jpeg',
    ],
    badge: 'Navratri special',
  },
  {
    id: 'rose-silk-saree',
    title: 'Rose Silk Soft Silk Saree with Zari Weaving Buttis & Tassels Pallu',
    detail: 'Soft silk · Zari weaving butties · Tassel pallu',
    price: 1499,
    weight: '—',
    category: 'Saree',
    subcategory: 'Silk Saree',
    image: '/saree/Silk Saree/Rose Silk Soft Silk Saree with Zari Weaving Buttis & Tassels Pallu/WhatsApp Image 2026-11-28 at 2.18.58 PM.jpeg',
    badge: 'New arrival',
  },
  {
    id: 'kanjeevaram-lehenga',
    title: 'Pure Kanjeevaram Silk Jacquard Lehenga with Full-Stitched Maggam Work Blouse & Cutwork Dupatta',
    detail: '42" length · 4 meter flair · Full-stitched free-size blouse · Cutwork dupatta',
    price: 2999,
    weight: '—',
    category: 'Lehenga Choli',
    subcategory: 'Traditional Lehenga Choli',
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Pure Kanjeevaram Silk Jacquard Lehenga with Full-Stitched Maggam Work Blouse & Cutwork Dupatta/WhatsApp Image 2026-11-28 at 3.58.02 PM.jpeg',
    badge: 'Wedding edit',
  },
  {
    id: 'rust-orange-suit',
    title: 'Rust Orange Maska Cotton Embroidered Suit Set with Gold Coin Dupatta',
    detail: 'Sizes M (38), L (40), XL (42) · Weight: 0.770 kg',
    price: 2299,
    weight: '770 gm',
    category: 'Kurti',
    subcategory: '3 Piece Set',
    image: '/kurti/3 piece pair/Rust Orange Maska Cotton Embroidered Suit Set with Gold Coin Dupatta/WhatsApp Image 2026-11-28 at 3.57.17 PM.jpeg',
    badge: 'New arrival',
  },
  {
    id: 'fendy-anarkali',
    title: 'Fendy Silk Embroidered Anarkali Suit Set with Pant & Dupatta',
    detail: 'Sizes M (38), L (40), XL (42), XXL (44) · Margin up to 3XL · Weight: approx. 1 kg',
    price: 1499,
    weight: 'Approx. 1 kg',
    category: 'Kurti',
    subcategory: '3 Piece Set',
    image: '/kurti/3 piece pair/Fendy Silk Embroidered Anarkali Suit Set with Pant & Dupatta/WhatsApp Image 2026-11-28 at 3.57.19 PM.jpeg',
    badge: 'Bestseller',
  },
  {
    id: 'fox-georgette-gown',
    title: 'Heavy Fox Georgette Embroidered Long Gown Set with Bottom & Dupatta',
    detail: 'Fully stitched · Sizes M (38), L (40), XL (42), XXL (44) · Weight: 1 kg',
    price: 2499,
    weight: '1 kg',
    category: 'Kurti',
    subcategory: '3 Piece Set',
    image: '/kurti/3 piece pair/Heavy Fox Georgette Embroidered Long Gown Set with Bottom & Dupatta/WhatsApp Image 2026-11-28 at 3.57.24 PM.jpeg',
    badge: 'Party pick',
  },
  {
    id: 'viscose-velvet-set',
    title: 'Viscose Velvet Embroidered Kurta & Palazzo Set with Georgette Dupatta',
    detail: 'Sizes M (38), L (40), XL (42), XXL (44) · Margin up to 3XL · Weight: approx. 1.2 kg',
    price: 2499,
    weight: 'Approx. 1.2 kg',
    category: 'Kurti',
    subcategory: '3 Piece Set',
    image: '/kurti/3 piece pair/Viscose Velvet Embroidered Kurta & Palazzo Set with Georgette Dupatta/WhatsApp Image 2026-11-28 at 3.57.29 PM.jpeg',
    badge: 'Festive pick',
  },
  {
    id: 'two-tone-tissue-set',
    title: 'Two-Tone Line Tissue Embroidered Top & Bottom Set with Matching Batwa',
    detail: 'Sizes M (38"), L (40"), XL (42"), XXL (44") · Weight: 0.700 kg',
    price: 2999,
    weight: '700 gm',
    category: 'Kurti',
    subcategory: '2 Piece Set',
    image: '/kurti/2 piece pair/Two-Tone Line Tissue Embroidered Top & Bottom Set with Matching Batwa/WhatsApp Image 2026-11-28 at 3.57.41 PM.jpeg',
    badge: 'Occasion wear',
  },
  {
    id: 'rayon-slub-set',
    title: 'Rayon Slub Embroidered Top & Bottom Set (XXS to 3XL)',
    detail: 'Sizes XXS, XS, S, M, L, XL, XXL, 3XL',
    price: 999,
    weight: '—',
    category: 'Kurti',
    subcategory: '2 Piece Set',
    image: '/kurti/2 piece pair/Rayon Slub Embroidered Top & Bottom Set (XXS to 3XL)/WhatsApp Image 2026-11-28 at 3.57.44 PM.jpeg',
    badge: 'Great value',
  },
  {
    id: 'rayon-cotton-sleeveless-set',
    title: "Women's Rayon Cotton Sleeveless Kurta & Bottom Set (S to XXL)",
    detail: 'Sizes S, M, L, XL, XXL',
    price: 950,
    weight: '—',
    category: 'Kurti',
    subcategory: '2 Piece Set',
    image: '/kurti/2 piece pair/Rayon Cotton Sleeveless Kurta & Bottom Set (S to XXL)/WhatsApp Image 2026-11-28 at 3.57.52 PM (1).jpeg',
    badge: 'New arrival',
  },
  {
    id: 'pure-cotton-set',
    title: "Women's Pure Cotton Embroidered Kurta & Bottom Set (S to 6XL)",
    detail: 'Sizes S, M, L, XL, XXL, 3XL, 4XL, 5XL, 6XL',
    price: 999,
    weight: '—',
    category: 'Kurti',
    subcategory: '2 Piece Set',
    image: '/kurti/2 piece pair/Women\'s Pure Cotton Embroidered Kurta & Bottom Set (S to 6XL)/WhatsApp Image 2026-11-28 at 3.57.49 PM.jpeg',
    badge: 'Plus size',
  },
  {
    id: 'rayon-embroidered-set',
    title: "Women's Rayon Embroidered Kurta & Bottom Set (S to 8XL)",
    detail: 'Sizes S, M, L, XL, XXL, 3XL, 4XL, 5XL, 6XL, 7XL, 8XL',
    price: 1349,
    weight: '—',
    category: 'Kurti',
    subcategory: '2 Piece Set',
    image: '/kurti/2 piece pair/Women\'s Rayon Embroidered Kurta & Bottom Set (S to 8XL)/WhatsApp Image 2026-11-28 at 3.57.54 PM.jpeg',
    badge: 'Inclusive fit',
  },
  {
    id: 'royal-pink-lehenga',
    title: 'Royal Pink Frendy Silk Sequins & Thread Embroidered Lehenga Choli Set',
    detail: 'Semi-stitched free-size lehenga up to 42" waist · 41" length · Unstitched blouse: 1 meter',
    price: 3350,
    weight: '—',
    category: 'Lehenga Choli',
    subcategory: 'Traditional Lehenga Choli',
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Royal Pink Frendy Silk Sequins & Thread Embroidered Lehenga Choli Set/WhatsApp Image 2026-11-28 at 3.57.59 PM.jpeg',
    badge: 'New arrival',
  },
  {
    id: 'net-ruffle-lehenga',
    title: 'Net Ruffle Multi-Dori & Sequence Embroidered Lehenga Choli Set',
    detail: '4 meter flair · Semi-stitched lehenga · Unstitched blouse fits up to 44" bust',
    price: 3499,
    weight: '—',
    category: 'Lehenga Choli',
    subcategory: 'Designer Lehenga Choli',
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Net Ruffle Multi-Dori & Sequence Embroidered Lehenga Choli Set/WhatsApp Image 2026-11-28 at 4.09.45 PM.jpeg',
    badge: 'Designer pick',
  },
  {
    id: 'star-georgette-lehenga',
    title: 'Star Georgette Digital Print Zari & Sequence Embroidered Lehenga Choli Set',
    detail: 'Georgette lehenga choli · Digital print · Zari and sequence embroidery',
    price: 3800,
    weight: '—',
    category: 'Lehenga Choli',
    subcategory: 'Designer Lehenga Choli',
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Star Georgette Digital Print Zari & Sequence Embroidered Lehenga Choli Set/WhatsApp Image 2026-11-28 at 4.09.40 PM.jpeg',
    badge: 'Just arrived',
  },
  {
    id: 'vichitra-silk-lehenga',
    title: 'Vichitra Silk Zari & Sequence Embroidered Lehenga Choli Set',
    detail: 'Vichitra silk · Zari and sequence embroidery',
    price: 3900,
    weight: '—',
    category: 'Lehenga Choli',
    subcategory: 'Traditional Lehenga Choli',
    image: '/lehnga-choli/TREDITIONAL LAHENGA CHOLI/Vichitra Silk Zari & Sequence Embroidered Lehenga Choli Set/WhatsApp Image 2026-11-28 at 4.09.43 PM.jpeg',
    badge: 'Occasion edit',
  },
  {
    id: 'mrudangi-tissue',
    title: 'Mrudangi Pure Banarasi Tissue Silk Saree with Contrast Paithani Border',
    detail: 'Contrast Paithani border · Pure tissue silk',
    price: 2499,
    weight: '—',
    category: 'Saree',
    subcategory: 'Banarasi Saree',
    image: '/saree/Banarasi Saree/Mrudangi Pure Banarasi Tissue Silk Saree With Contrast Paithani Border/WhatsApp Image 2026-11-28 at 1.56.36 PM.jpeg',
    badge: 'New arrival',
  },
  {
    id: 'navy-banarasi',
    title: "Women's Navy Blue Soft Banarasi Silk Saree",
    detail: 'Golden zari weaving · Floral butti · Unstitched blouse piece',
    price: 799,
    weight: '500 gm',
    category: 'Saree',
    subcategory: 'Banarasi Saree',
    image: '/saree/Banarasi Saree/Navy Blue Soft Banarasi Silk Saree/WhatsApp Image 2026-11-28 at 1.31.43 PM (1).jpeg',
    badge: 'Bestseller',
  },
  {
    id: 'rajwadi-pashmina',
    title: "Women's Pure & Soft Rajwadi Pashmina Silk Saree",
    detail: 'Kashmiri thread-woven pallu · Zari border · Running butti blouse',
    price: 2499,
    weight: '850 gm',
    category: 'Saree',
    subcategory: 'Silk Saree',
    image: '/saree/Silk Saree/Pure & Soft Rajwadi Pashmina Silk Wearing Saree With Kashmiri Thread Woven Pallu,Zari Border & Running Butti Blouse/WhatsApp Image 2026-11-28 at 1.31.48 PM.jpeg',
    badge: 'Just arrived',
  },
  {
    id: 'dola-silk',
    title: 'Traditional Pure Dola Silk Jacquard Weaving Saree',
    detail: 'A vibrant traditional weave for your special celebrations.',
    price: 2699,
    weight: '—',
    category: 'Saree',
    subcategory: 'Designer Saree',
    image: '/saree/Designer Saree/Traditional Pure Dola Silk Jacquard Wearing Saree/WhatsApp Image 2026-11-28 at 1.31.54 PM.jpeg',
    badge: 'Festive pick',
  },
  {
    id: 'plain-linen-digital-print',
    title: 'Plain Linen Digital Print Saree',
    detail: 'Fabric: Plain linen · Work: Digital print · Length: 6.30 metres with blouse · Blouse: Same as picture, unstitched',
    price: 999,
    weight: '—',
    category: 'Saree',
    subcategory: 'Cotton Saree',
    image: '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.41 PM (1).jpeg',
    images: [
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.41 PM (1).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.41 PM (2).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.41 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.42 PM (1).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.42 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.43 PM (1).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.43 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.44 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.45 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.46 PM (1).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.46 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.47 PM (1).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.47 PM (2).jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.47 PM.jpeg',
      '/saree/Cotton Saree/Plain Linen/WhatsApp Image 2026-11-30 at 1.02.48 PM.jpeg',
    ],
    badge: 'New arrival',
  },
  {
    id: 'timeless-gold-foil-gotta-patti',
    title: 'Timeless Gold Foil Print with Gotta Patti Jaal Saree',
    detail: 'Premium soft cotton finish · Saree length: 5.50 metres · Matching 1 metre running blouse piece · Handcrafted designer tassels on the pallu',
    price: 1499,
    weight: '—',
    category: 'Saree',
    subcategory: 'Cotton Saree',
    image: '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.06 PM.jpeg',
    images: [
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.06 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.09 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.09 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.24 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.30 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.31 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.31 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.32 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.32 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.33 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.33 PM (2).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.33 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.34 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.35 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.36 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.36 PM.jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.37 PM (1).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.37 PM (2).jpeg',
      '/saree/Cotton Saree/IMELESS GOLD FOIL PRINT WITH GOTTA PATTI JAAL SAREE COLLECTION/WhatsApp Image 2026-11-30 at 1.21.37 PM.jpeg',
    ],
    badge: 'Collection pick',
  },
  {
    id: 'heavy-soft-net-thread-sequin',
    title: 'Heavy Soft Net Thread & Sequin Embroidery Saree',
    detail: 'Fabric: Heavy soft net · Work: Thread and sequin embroidery · Cut: 5.50 metres · Weight: Approx. 750 gm · Blouse: Heavy Banglori silk, plain, 0.80 metre unstitched, customizable',
    price: 2599,
    weight: '750 gm',
    category: 'Saree',
    subcategory: 'Party Wear Saree',
    image: '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.10 PM.jpeg',
    images: [
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.10 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.17 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.18 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.19 PM (1).jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.19 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.20 PM (1).jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.20 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.21 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.22 PM (1).jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.22 PM (2).jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.22 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.24 PM (1).jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.24 PM.jpeg',
      '/saree/Party Wear Saree/Heavy Banglori Silk/WhatsApp Image 2026-11-30 at 1.29.25 PM.jpeg',
    ],
    badge: 'Party wear',
  },
  {
    id: 'crunchy-fabric-embroidery',
    title: 'Crunchy Fabric Embroidery Saree',
    detail: 'Soft and lightweight crunchy fabric · Multi-thread floral embroidery · Contrast piping border · Running embroidered blouse with piping',
    price: 2250,
    weight: '—',
    category: 'Saree',
    subcategory: 'Party Wear Saree',
    image: '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.20 PM.jpeg',
    images: [
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.20 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.40 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.44 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.47 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.32.52 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.06 PM (1).jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.06 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.07 PM (1).jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.07 PM (2).jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.07 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.08 PM (1).jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.08 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.09 PM (1).jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.09 PM.jpeg',
      '/saree/Party Wear Saree/Crunchy Fabric Embroidery Saree/WhatsApp Image 2026-11-30 at 1.33.10 PM.jpeg',
    ],
    badge: 'Embroidery edit',
  },
  {
    id: 'bollywood-net-saree',
    title: 'Bollywood Heavy Butterfly Net Saree',
    detail: 'Heavy butterfly net · 5 mm multi and sequin work · Jhalar border · Unstitched net blouse with heavy front and back work · Free shipping',
    price: 1999,
    weight: '—',
    category: 'Saree',
    subcategory: 'Designer Saree',
    image: '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.31 PM.jpeg',
    images: [
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.31 PM.jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.34 PM.jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.39 PM.jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.42 PM (1).jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.42 PM (2).jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.42 PM.jpeg',
      '/saree/Designer Saree/BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.38.43 PM.jpeg',
    ],
    badge: 'Free shipping',
  },
  {
    id: 'trending-bollywood-net-saree',
    title: 'Trending Bollywood Heavy Butterfly Net Saree',
    detail: 'Heavy butterfly net · 5 mm sequins and multi C-pallu work on 4.40 metre · Pallu jhalar · Unstitched net blouse with heavy front, back and sleeve work plus jhalar',
    price: 1999,
    weight: '—',
    category: 'Saree',
    subcategory: 'Designer Saree',
    image: '/saree/Designer Saree/TRENDING BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.42.56 PM.jpeg',
    images: [
      '/saree/Designer Saree/TRENDING BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.42.56 PM.jpeg',
      '/saree/Designer Saree/TRENDING BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.43.00 PM.jpeg',
      '/saree/Designer Saree/TRENDING BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.43.01 PM.jpeg',
      '/saree/Designer Saree/TRENDING BOLLYWOOD NET SAREE/WhatsApp Image 2026-11-30 at 1.43.02 PM.jpeg',
    ],
    badge: 'Trending',
  },
]

const whatsappNumber = '918238854763'
const instagramUrl = 'https://www.instagram.com/narachi_texworld?bqrl=bWZvMHZkM2dhaHBu&utm_source=qr'
const facebookUrl = 'https://www.facebook.com/share/1NHwLhV9Gm/?mibextid=wwXIfr'
const subcategoryNames = categories.flatMap((category) => category.subcategories)

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></>,
    facebook: <path d="M14 21v-8h3l.5-3H14V8.2c0-1 .3-1.7 1.8-1.7h2V3.8c-.4-.1-1.7-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8V10H8v3h2.3v8H14Z" />,
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`
}

function orderLink(product) {
  const message = `Hello Narachi Texworld! I'm interested in the ${product.title} (${formatPrice(product.price)}). Please share more details.`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

function ProductCard({ product }) {
  const originalPrice = Math.round(product.price * 1.1)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const images = product.images?.length ? product.images : [product.image]

  const showPrevious = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    setGalleryIndex((index) => (index - 1 + images.length) % images.length)
  }

  const showNext = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    setGalleryIndex((index) => (index + 1) % images.length)
  }

  const handleTouchEnd = (event) => {
    if (touchStart === null) return
    const distance = event.changedTouches[0].clientX - touchStart
    if (Math.abs(distance) > 45) {
      distance > 0 ? showPrevious() : showNext()
    }
    setTouchStart(null)
  }

  return (
    <article className="product-card">
      <div className="product-image-link" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={handleTouchEnd}>
        <a href={orderLink(product)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.title} on WhatsApp`}>
          <img className="product-image" src={images[galleryIndex]} alt={`${product.title} - view ${galleryIndex + 1}`} loading="lazy" />
        </a>
        <span className="product-badge">{product.badge}</span>
        <span className="quick-view"><Icon name="bag" size={16} /> Enquire</span>
        {images.length > 1 && (
          <>
            <button className="gallery-button gallery-button-prev" type="button" onClick={showPrevious} aria-label="Previous photo">&#8249;</button>
            <button className="gallery-button gallery-button-next" type="button" onClick={showNext} aria-label="Next photo">&#8250;</button>
            <span className="gallery-count">{galleryIndex + 1} / {images.length}</span>
          </>
        )}
      </div>
      <div className="product-copy">
        <p className="product-category">{product.subcategory}</p>
        <h3>{product.title}</h3>
        <p className="product-detail">{product.detail}</p>
        <div className="product-bottom">
          <div className="price-line">
            <strong>{formatPrice(product.price)}</strong>
            <del>{formatPrice(originalPrice)}</del>
            <span className="discount">10% off</span>
          </div>
          <a className="text-link" href={orderLink(product)} target="_blank" rel="noreferrer">Shop <Icon name="arrow" size={15} /></a>
        </div>
        <p className="weight-note">Weight: {product.weight}</p>
      </div>
    </article>
  )
}

function App() {
  const [page, setPage] = useState(() => window.location.hash.replace('#/', '') || 'home')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [search, setSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const syncPage = () => setPage(window.location.hash.replace('#/', '') || 'home')
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSubcategory = selectedSubcategory === 'All' || product.subcategory === selectedSubcategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${product.title} ${product.detail} ${product.subcategory}`.toLowerCase().includes(query)
    return matchesCategory && matchesSubcategory && matchesSearch
  }), [selectedCategory, selectedSubcategory, search])

  const navigate = (nextPage, category = 'All', subcategory = 'All') => {
    setSelectedCategory(category)
    setSelectedSubcategory(subcategory)
    setSearch('')
    setMobileMenuOpen(false)
    window.location.hash = `/${nextPage}`
  }

  const categoryPage = page === 'collections'
  const arrivalsPage = page === 'new-arrivals'
  const heading = categoryPage
    ? selectedCategory === 'All' ? 'Find your festive favourite' : `${selectedCategory}, thoughtfully chosen`
    : arrivalsPage ? 'The newest in our world' : 'A little tradition. A lot of you.'

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Thoughtful Indian wear, made for your moments</span>
        <a href="tel:+919054909085">Need help? <strong>+91 90549 09085</strong></a>
      </div>

      <header className="site-header">
        <button className="mobile-menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}>
          <Icon name="menu" size={22} />
        </button>
        <a className="brand" href="#/home" onClick={() => navigate('home')} aria-label="Narachi Texworld home">
          <img src="/logo.jpeg" alt="Narachi Texworld" />
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className={page === 'home' ? 'active' : ''} href="#/home" onClick={() => navigate('home')}>Home</a>
          <a className={arrivalsPage ? 'active' : ''} href="#/new-arrivals" onClick={() => navigate('new-arrivals')}>New arrivals</a>
          <a className={categoryPage && selectedCategory === 'Kurti' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Kurti')}>Kurti</a>
          <a className={categoryPage && selectedCategory === 'Saree' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Saree')}>Saree</a>
          <a className={categoryPage && selectedCategory === 'Lehenga Choli' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Lehenga Choli')}>Lehenga choli</a>
        </nav>
        <a href="#/collections" className="header-search" onClick={() => navigate('collections', 'All')} aria-label="Browse collections">
          <Icon name="search" size={20} /><span>Explore</span>
        </a>
      </header>

      <main>
        {!categoryPage && !arrivalsPage && (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <p className="eyebrow"><span className="eyebrow-line" /> THE NARACHI EDIT</p>
                <h1>Wear your<br /><em>story</em> beautifully.</h1>
                <p className="hero-description">A thoughtful curation of Indian wear for the days you’ll remember — and all the ones in between.</p>
                <button className="primary-button" onClick={() => navigate('collections', 'All')}>Explore the collection <Icon name="arrow" /></button>
                <div className="hero-note"><span className="note-star">✳</span> Made for the moments that matter</div>
              </div>
              <div className="hero-visual">
                <img src="/saree/Silk Saree/Rose Silk Soft Silk Saree with Zari Weaving Buttis & Tassels Pallu/WhatsApp Image 2026-11-28 at 2.18.58 PM.jpeg" alt="Rose silk soft silk saree" />
                <div className="hero-image-caption"><span>THE BANARASI EDIT</span><span>01 / 03</span></div>
                <div className="hero-seal"><span>ROOTED IN</span><strong>India</strong><span>WORN EVERYWHERE</span></div>
              </div>
              <div className="hero-index">SURAT · EST. WITH LOVE</div>
            </section>

            <section className="category-section section-wrap">
              <div className="section-heading">
                <div><p className="eyebrow">DRESS FOR YOUR MOMENT</p><h2>Explore our collections</h2></div>
                <button className="text-link" onClick={() => navigate('collections', 'All')}>View all collections <Icon name="arrow" size={16} /></button>
              </div>
              <div className="category-grid">
                {categories.map((category, index) => (
                  <button className={`category-card category-card-${index + 1}`} key={category.name} onClick={() => navigate('collections', category.name)}>
                    <img src={category.image} alt="" loading="lazy" />
                    <span className="category-number">0{index + 1}</span>
                    <span className="category-info"><span>{category.description}</span><strong>{category.name}</strong><span className="category-explore">Explore <Icon name="arrow" size={15} /></span></span>
                  </button>
                ))}
              </div>
            </section>

            <section className="featured-section">
              <div className="section-wrap">
                <div className="section-heading">
                  <div><p className="eyebrow">FRESH FROM OUR STUDIO</p><h2>A new kind of heirloom</h2></div>
                  <button className="text-link" onClick={() => navigate('new-arrivals')}>Shop new arrivals <Icon name="arrow" size={16} /></button>
                </div>
                <div className="product-grid">
                  {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
              </div>
            </section>
          </>
        )}

        {(categoryPage || arrivalsPage) && (
          <section className="listing-section section-wrap">
            <div className="collection-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> NARACHI TEXWORLD / {arrivalsPage ? 'JUST ARRIVED' : 'COLLECTIONS'}</p>
              <h1>{heading}</h1>
              <p>{arrivalsPage ? 'Meet the pieces we can’t wait for you to make your own.' : 'Find the colours, craft and little details that feel just like you.'}</p>
            </div>
            <div className="collection-tabs" aria-label="Product categories">
              <button className={selectedCategory === 'All' ? 'selected' : ''} onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All') }}>All collections</button>
              {categories.map(({ name }) => <button key={name} className={selectedCategory === name ? 'selected' : ''} onClick={() => { setSelectedCategory(name); setSelectedSubcategory('All') }}>{name}</button>)}
            </div>
            <div className="subcategory-list" aria-label="Filter by style">
              {subcategoryNames.filter((name) => selectedCategory === 'All' || categories.find((category) => category.name === selectedCategory)?.subcategories.includes(name)).map((name) => (
                <button key={name} className={selectedSubcategory === name ? 'selected' : ''} onClick={() => setSelectedSubcategory(selectedSubcategory === name ? 'All' : name)}>{name}</button>
              ))}
            </div>
            <div className="listing-toolbar">
              <p><strong>{visibleProducts.length}</strong> {visibleProducts.length === 1 ? 'piece' : 'pieces'} to fall in love with</p>
              <label className="search-field"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search products" /></label>
            </div>
            {visibleProducts.length > 0 ? (
              <div className="product-grid listing-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
            ) : (
              <div className="empty-state">
                <span className="empty-flower">✳</span>
                <h2>Something lovely is on its way.</h2>
                <p>We’re curating this edit now. Message us and we’ll help you find just the right piece.</p>
                <a className="primary-button" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Narachi Texworld! Please share your latest ${selectedSubcategory !== 'All' ? selectedSubcategory : selectedCategory} collection.`)}`} target="_blank" rel="noreferrer">Ask us on WhatsApp <Icon name="arrow" /></a>
              </div>
            )}
          </section>
        )}

        <section className="promise-strip">
          <div><span className="promise-icon">✳</span><p><strong>Made for moments</strong><span>Pieces that feel like you</span></p></div>
          <div><span className="promise-icon">↗</span><p><strong>Surat to your doorstep</strong><span>Thoughtfully packed, always</span></p></div>
          <div><span className="promise-icon">♡</span><p><strong>Here to help</strong><span>Personal styling on WhatsApp</span></p></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/logo.jpeg" alt="Narachi Texworld" />
            <p>Indian wear with a little more meaning.<br />Made for your moments, from our home in Surat.</p>
            <div className="social-links"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow Narachi Texworld on Instagram"><Icon name="instagram" size={18} /><span>Instagram</span></a><a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Follow Narachi Texworld on Facebook"><Icon name="facebook" size={18} /><span>Facebook</span></a></div>
          </div>
          <div className="footer-column"><h3>Explore</h3><a href="#/home" onClick={() => navigate('home')}>Home</a><a href="#/new-arrivals" onClick={() => navigate('new-arrivals')}>New arrivals</a>{categories.map(({ name }) => <a key={name} href="#/collections" onClick={() => navigate('collections', name)}>{name}</a>)}</div>
          <div className="footer-column"><h3>We’re here for you</h3><a href="tel:+919054909085">Customer care: +91 90549 09085</a><a href="https://wa.me/918238854763" target="_blank" rel="noreferrer">WhatsApp: +91 82388 54763</a><a href="mailto:NarachiTexworld@Gmail.Com">NarachiTexworld@Gmail.Com</a><p className="address"><Icon name="pin" size={16} /> 007 Fairmount Park, opposite Orange Business Park, near RTM 2, Saroli, Surat – 395010</p></div>
          <div className="footer-column bank-details"><h3>Bank transfer</h3><p>NARACHI ENTERPRISES</p><p>Axis Bank, Surat · Current Account</p><details><summary>View account details</summary><p>Account no.: 920020058288961</p><p>IFSC: UTIB0000848</p></details></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Narachi Texworld · A brand of Narachi Enterprises</span><span>Made with care in Surat, India</span></div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/918238854763" target="_blank" rel="noreferrer" aria-label="Chat with Narachi Texworld on WhatsApp">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.5-8.41Zm-8.44 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.91-9.9a9.83 9.83 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.92 9.9Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.79-1.66-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.18 5.05 4.46.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.13-.27-.2-.57-.35Z" /></svg>
        <span>Chat with us</span>
      </a>
    </div>
  )
}

export default App
