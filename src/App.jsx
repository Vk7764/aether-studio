import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Sun,
  Moon,
  Star,
  Check,
  Plus,
  Minus,
  Trash2,
  X,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  SlidersHorizontal,
  Eye,
  Tag,
  CheckCircle2,
  ThumbsUp,
  Headphones,
  Layers,
  CreditCard,
  Lock,
  Menu,
  ChevronRight,
  Package
} from 'lucide-react';

// ============================================================================
// CURRENCY FORMATTER & FINISH DEFINITIONS
// ============================================================================
const INR_RATE = 84;

const FINISHES = [
  {
    id: 'obsidian',
    name: 'Obsidian Matte',
    sku: 'ATH-ONE-OBS',
    swatch: '#1E1E22',
    shellPrimary: '#242429',
    shellSecondary: '#141417',
    metalAccent: '#52525B',
    cushion: '#18181B',
    glow: 'rgba(161, 161, 170, 0.22)'
  },
  {
    id: 'titanium',
    name: 'Brushed Titanium',
    sku: 'ATH-ONE-TIT',
    swatch: '#9CA3AF',
    shellPrimary: '#B4B9C2',
    shellSecondary: '#7B818C',
    metalAccent: '#E4E4E7',
    cushion: '#3F3F46',
    glow: 'rgba(212, 212, 216, 0.34)'
  },
  {
    id: 'dune',
    name: 'Dune Sand',
    sku: 'ATH-ONE-DUN',
    swatch: '#D6C7B2',
    shellPrimary: '#DFD2BF',
    shellSecondary: '#B8A68E',
    metalAccent: '#C29B61',
    cushion: '#57534E',
    glow: 'rgba(214, 199, 178, 0.36)'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL SVG ILLUSTRATIONS FOR ALL STORE PRODUCTS
// ============================================================================
const ProductArtworkSVG = ({ productId, finishId = 'obsidian', className = '' }) => {
  const finish = FINISHES.find((f) => f.id === finishId) || FINISHES[0];

  // 1. Flagship Aether One ANC Headphones (Dynamic Finish & Rim Glow)
  if (productId === 'aether-one') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        <defs>
          <radialGradient id={`studio-glow-${finish.id}`} cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor={finish.swatch} stopOpacity="0.35" />
            <stop offset="65%" stopColor={finish.metalAccent} stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`cup-grad-${finish.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={finish.shellPrimary} />
            <stop offset="55%" stopColor={finish.shellSecondary} />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
          <linearGradient id={`yoke-grad-${finish.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={finish.metalAccent} />
            <stop offset="100%" stopColor={finish.shellSecondary} />
          </linearGradient>
        </defs>

        {/* Ambient Studio Backlight */}
        <circle cx="210" cy="215" r="175" fill={`url(#studio-glow-${finish.id})`} />
        <circle cx="210" cy="215" r="145" stroke={finish.metalAccent} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 6" />

        {/* Outer Headband Arch */}
        <path
          d="M 102 225 C 102 108, 318 108, 318 225"
          stroke={`url(#cup-grad-${finish.id})`}
          strokeWidth="22"
          strokeLinecap="round"
        />
        {/* Inner Stitched Headband Cushion */}
        <path
          d="M 122 195 C 138 124, 282 124, 298 195"
          stroke={finish.cushion}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 145 162 C 175 136, 245 136, 275 162"
          stroke={finish.metalAccent}
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />

        {/* Machined Aluminum Adjustment Yokes */}
        <rect x="94" y="205" width="12" height="58" rx="6" fill={`url(#yoke-grad-${finish.id})`} />
        <rect x="314" y="205" width="12" height="58" rx="6" fill={`url(#yoke-grad-${finish.id})`} />

        {/* Left & Right Plush Memory-Foam Ear Cushions */}
        <rect x="116" y="232" width="24" height="96" rx="12" fill={finish.cushion} />
        <rect x="280" y="232" width="24" height="96" rx="12" fill={finish.cushion} />

        {/* Left Earcup Shell + Tactile Rotary Dial */}
        <rect
          x="84"
          y="236"
          width="38"
          height="88"
          rx="18"
          fill={`url(#cup-grad-${finish.id})`}
          stroke={finish.metalAccent}
          strokeWidth="1.5"
        />
        <circle cx="94" cy="264" r="6" fill={finish.metalAccent} />
        <circle cx="94" cy="264" r="2.2" fill="#10B981" />

        {/* Right Earcup Shell + Acoustic Micro-Perforation Ring */}
        <rect
          x="298"
          y="236"
          width="38"
          height="88"
          rx="18"
          fill={`url(#cup-grad-${finish.id})`}
          stroke={finish.metalAccent}
          strokeWidth="1.5"
        />
        <line x1="326" y1="258" x2="326" y2="302" stroke={finish.metalAccent} strokeWidth="2.5" strokeLinecap="round" />

        {/* Subtle Studio Floor Shadow */}
        <ellipse cx="210" cy="364" rx="115" ry="10" fill="#000000" fillOpacity="0.22" />
      </svg>
    );
  }

  // 2. Aether Pro Reference Planar Headphones
  if (productId === 'aether-pro') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        <defs>
          <linearGradient id="pro-metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4D4D8" />
            <stop offset="50%" stopColor="#71717A" />
            <stop offset="100%" stopColor="#27272A" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="215" r="142" stroke="#D97706" strokeOpacity="0.22" strokeWidth="1" />
        {/* Dual Suspension Strap */}
        <path d="M 96 225 C 96 98, 324 98, 324 225" stroke="url(#pro-metal)" strokeWidth="16" strokeLinecap="round" />
        <path d="M 118 202 C 132 132, 288 132, 302 202" stroke="#27272A" strokeWidth="8" strokeLinecap="round" />
        {/* CNC Yokes */}
        <path d="M 90 212 L 90 278 M 330 212 L 330 278" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
        {/* Oversized Planar Magnetic Earcups */}
        <rect x="115" y="226" width="26" height="106" rx="13" fill="#18181B" />
        <rect x="279" y="226" width="26" height="106" rx="13" fill="#18181B" />
        <rect x="78" y="230" width="42" height="98" rx="20" fill="url(#pro-metal)" stroke="#D97706" strokeWidth="1.5" />
        <rect x="300" y="230" width="42" height="98" rx="20" fill="url(#pro-metal)" stroke="#D97706" strokeWidth="1.5" />
        {/* Open-back Acoustic Louvers */}
        <line x1="90" y1="254" x2="106" y2="254" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="90" y1="268" x2="106" y2="268" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="90" y1="282" x2="106" y2="282" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="90" y1="296" x2="106" y2="296" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="210" cy="368" rx="120" ry="10" fill="#000000" fillOpacity="0.22" />
      </svg>
    );
  }

  // 3. Magnetic Qi2 Charging Dock
  if (productId === 'charging-dock') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        <defs>
          <linearGradient id="dock-alu" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4E4E7" />
            <stop offset="60%" stopColor="#A1A1AA" />
            <stop offset="100%" stopColor="#52525B" />
          </linearGradient>
        </defs>
        {/* Heavy Machined Base */}
        <ellipse cx="210" cy="318" rx="108" ry="26" fill="#27272A" />
        <ellipse cx="210" cy="310" rx="108" ry="24" fill="url(#dock-alu)" />
        {/* Angled Anodized Stem */}
        <path d="M 196 308 L 222 178 L 242 182 L 218 308 Z" fill="url(#dock-alu)" />
        {/* Magnetic Qi2 Charging Puck */}
        <ellipse cx="215" cy="168" rx="64" ry="54" transform="rotate(-14 215 168)" fill="#18181B" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="215" cy="168" rx="44" ry="36" transform="rotate(-14 215 168)" stroke="#71717A" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Secondary Earbud Pad */}
        <ellipse cx="255" cy="310" rx="28" ry="8" fill="#18181B" stroke="#10B981" strokeWidth="1.2" />
      </svg>
    );
  }

  // 4. Acoustic Merino Felt Desk Mat
  if (productId === 'desk-mat') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        {/* Perspective Desk Mat */}
        <polygon points="62,250 245,145 368,215 185,320" fill="#3F3F46" stroke="#71717A" strokeWidth="1.5" />
        <polygon points="62,250 185,320 185,328 62,258" fill="#18181B" />
        <polygon points="185,320 368,215 368,223 185,328" fill="#27272A" />
        {/* Stitched Leather Accent Tag */}
        <polygon points="145,275 172,260 184,267 157,282" fill="#B45309" />
        {/* Subtle Acoustic Weave Lines */}
        <line x1="105" y1="242" x2="245" y2="162" stroke="#52525B" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="135" y1="260" x2="275" y2="180" stroke="#52525B" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="165" y1="278" x2="305" y2="198" stroke="#52525B" strokeWidth="1" strokeDasharray="3 5" />
      </svg>
    );
  }

  // 5. CNC Aluminum Monitor Riser
  if (productId === 'monitor-riser') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        <defs>
          <linearGradient id="riser-top" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4D4D8" />
            <stop offset="100%" stopColor="#A1A1AA" />
          </linearGradient>
        </defs>
        {/* Walnut & Aluminum Shelf */}
        <polygon points="56,225 235,145 366,195 187,275" fill="url(#riser-top)" />
        <polygon points="56,225 187,275 187,287 56,237" fill="#78350F" />
        <polygon points="187,275 366,195 366,207 187,287" fill="#52525B" />
        {/* Machined Aluminum Legs */}
        <polygon points="72,242 86,248 86,292 72,286" fill="#27272A" />
        <polygon points="172,282 186,288 186,332 172,326" fill="#27272A" />
        <polygon points="344,212 358,206 358,250 344,256" fill="#27272A" />
      </svg>
    );
  }

  // 6. Studio DAC & Amp Mini
  if (productId === 'studio-dac') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        {/* Monoblock Chassis */}
        <rect x="95" y="165" width="230" height="96" rx="18" fill="#18181B" stroke="#52525B" strokeWidth="2" />
        <rect x="105" y="175" width="210" height="76" rx="12" fill="#27272A" />
        {/* Knurled Volume Dial */}
        <circle cx="268" cy="213" r="24" fill="#D4D4D8" stroke="#D97706" strokeWidth="2" />
        <circle cx="268" cy="213" r="16" fill="#3F3F46" />
        <line x1="268" y1="197" x2="268" y2="205" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Balanced 4.4mm & 6.35mm Jacks */}
        <circle cx="145" cy="213" r="11" fill="#09090B" stroke="#D97706" strokeWidth="2" />
        <circle cx="182" cy="213" r="8" fill="#09090B" stroke="#A1A1AA" strokeWidth="1.8" />
        {/* OLED Sample Rate Readout */}
        <rect x="134" y="186" width="84" height="12" rx="3" fill="#09090B" />
        <text x="176" y="195" textAnchor="middle" fill="#10B981" fontFamily="monospace" fontSize="8">
          32-BIT / 384kHz
        </text>
      </svg>
    );
  }

  // 7. Braided USB-C Reference Cable
  if (productId === 'braided-cable') {
    return (
      <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
        <path
          d="M 125 145 C 125 290, 295 130, 295 275"
          stroke="#3F3F46"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 125 145 C 125 290, 295 130, 295 275"
          stroke="#D97706"
          strokeWidth="3"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        {/* CNC Connector Housings */}
        <rect x="113" y="105" width="24" height="44" rx="6" fill="#D4D4D8" />
        <rect x="119" y="91" width="12" height="14" rx="2" fill="#71717A" />
        <rect x="283" y="271" width="24" height="44" rx="6" fill="#D4D4D8" />
        <rect x="289" y="315" width="12" height="14" rx="2" fill="#71717A" />
      </svg>
    );
  }

  // 8. Molded Hardshell Travel Case
  return (
    <svg viewBox="0 0 420 420" className={`w-full h-full ${className}`} fill="none">
      <rect x="112" y="110" width="196" height="205" rx="54" fill="#27272A" stroke="#71717A" strokeWidth="2" />
      <rect x="126" y="124" width="168" height="177" rx="44" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
      {/* Weatherproof Zipper Track */}
      <rect x="112" y="110" width="196" height="205" rx="54" stroke="#D97706" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Embossed Aether Emblem */}
      <circle cx="210" cy="212" r="22" stroke="#A1A1AA" strokeWidth="1.5" />
      <path d="M 201 220 L 210 202 L 219 220 M 204 215 H 216" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

// ============================================================================
// STORE PRODUCT CATALOG & SPEC COMPARISON DATA
// ============================================================================
const PRODUCTS = [
  {
    id: 'aether-one',
    name: 'Aether One ANC Headphones',
    category: 'Audio',
    priceUSD: 199,
    rating: 4.9,
    reviewsCount: 1240,
    featuredRank: 1,
    badge: 'Flagship',
    defaultFinish: 'Obsidian Matte',
    finishes: ['Obsidian Matte', 'Brushed Titanium', 'Dune Sand'],
    tagline: '45-hour hybrid active noise cancellation in anodized 6061 aluminum.',
    specs: [
      '40mm Custom Beryllium-Coated Dynamic Drivers',
      '-42 dB Hybrid Adaptive ANC + Transparency Mode',
      '45 Hours Battery Life (5-min charge = 4 hrs playback)',
      '248g Featherweight Anodized 6061 Aluminum Frame',
      'Bluetooth 5.4 Multipoint + Lossless USB-C Audio'
    ]
  },
  {
    id: 'aether-pro',
    name: 'Aether Pro Reference Cans',
    category: 'Audio',
    priceUSD: 349,
    rating: 4.9,
    reviewsCount: 618,
    featuredRank: 2,
    badge: 'Studio Reference',
    defaultFinish: 'Brushed Titanium',
    finishes: ['Brushed Titanium', 'Obsidian Matte'],
    tagline: '50mm planar magnetic drivers engineered for mastering & spatial mixing.',
    specs: [
      '50mm Ultra-Thin Planar Magnetic Transducers',
      '-48 dB Dual-Chip Adaptive Noise Cancellation',
      '65 Hours Continuous Wireless Playback',
      '360° Dynamic Spatial Audio with Head Tracking',
      'Includes Balanced 4.4mm + USB-C Reference Cables'
    ]
  },
  {
    id: 'charging-dock',
    name: 'Magnetic Qi2 Charging Dock',
    category: 'Desk Setup',
    priceUSD: 59,
    rating: 4.8,
    reviewsCount: 892,
    featuredRank: 3,
    badge: 'Bestseller',
    defaultFinish: 'Brushed Titanium',
    finishes: ['Brushed Titanium', 'Obsidian Matte'],
    tagline: 'Weighted CNC aluminum 2-in-1 magnetic stand for phone & earbuds.',
    specs: [
      '15W Certified Qi2 Fast Magnetic Wireless Charging',
      'Secondary 5W Recessed Earbud Charging Pad',
      '460g CNC-Machined Solid Aluminum Weighted Base',
      'Adjustable 65° Viewing Tilt for StandBy Mode'
    ]
  },
  {
    id: 'desk-mat',
    name: 'Acoustic Merino Desk Mat',
    category: 'Desk Setup',
    priceUSD: 42,
    rating: 4.9,
    reviewsCount: 1045,
    featuredRank: 4,
    badge: 'Editor’s Pick',
    defaultFinish: 'Charcoal Slate',
    finishes: ['Charcoal Slate', 'Dune Sand'],
    tagline: '4mm dense German merino wool felt with natural cork anti-slip base.',
    specs: [
      'Dimensions: 900mm × 400mm × 4mm Full-Desk Coverage',
      '100% Virgin Merino Wool Felt Dampens Keystroke Resonance',
      'Natural Portuguese Cork Underlayer Prevents Shifting',
      'Vegetable-Tanned Full-Grain Leather Edge Tab'
    ]
  },
  {
    id: 'monitor-riser',
    name: 'CNC Aluminum & Walnut Riser',
    category: 'Desk Setup',
    priceUSD: 149,
    rating: 4.8,
    reviewsCount: 412,
    featuredRank: 5,
    badge: 'Limited Batch',
    defaultFinish: 'Walnut / Titanium',
    finishes: ['Walnut / Titanium', 'Obsidian / Ash'],
    tagline: 'Ergonomic display elevation with concealed aluminum storage shelf.',
    specs: [
      'Supports Studio Displays & Ultrawides up to 45 kg',
      'Elevates Screen 110mm to Eye-Level Ergonomics',
      'Integrated Under-Shelf Bay for Mac Mini / Studio DAC',
      'Solid American Black Walnut + Anodized Legs'
    ]
  },
  {
    id: 'studio-dac',
    name: 'Studio DAC & Amp Mini',
    category: 'Audio',
    priceUSD: 179,
    rating: 4.9,
    reviewsCount: 328,
    featuredRank: 6,
    badge: 'Audiophile',
    defaultFinish: 'Obsidian Matte',
    finishes: ['Obsidian Matte'],
    tagline: 'Desktop 32-bit/384kHz balanced headphone amplifier with OLED readout.',
    specs: [
      'Dual ESS Sabre Reference DAC Architecture',
      '4.4mm Balanced + 6.35mm Single-Ended Outputs',
      'Precision Weighted Stepped Aluminum Volume Dial',
      'Zero-Noise Floor for Sensitive Planar & IEM Gear'
    ]
  },
  {
    id: 'braided-cable',
    name: 'Braided USB-C Reference Cable',
    category: 'Accessories',
    priceUSD: 29,
    rating: 4.7,
    reviewsCount: 530,
    featuredRank: 7,
    badge: null,
    defaultFinish: 'Bronze / Obsidian',
    finishes: ['Bronze / Obsidian'],
    tagline: '2-meter Kevlar-reinforced paracord cable with 240W PD & lossless audio.',
    specs: [
      '240W USB-C Power Delivery + 20Gbps Data Transfer',
      'Silver-Plated Oxygen-Free Copper Audio Conductors',
      'CNC Aluminum Strain-Relief Housings',
      'Tangle-Free Custom Woven Matte Jacket'
    ]
  },
  {
    id: 'travel-case',
    name: 'Molded Hardshell Travel Case',
    category: 'Accessories',
    priceUSD: 39,
    rating: 4.8,
    reviewsCount: 476,
    featuredRank: 8,
    badge: null,
    defaultFinish: 'Obsidian Matte',
    finishes: ['Obsidian Matte'],
    tagline: 'Weather-sealed EVA shell tailored for Aether One & Pro headphones.',
    specs: [
      'Crush-Resistant Ballistic Nylon & EVA Molded Exterior',
      'Microfiber Interior Cradle + Magnetic Cable Pouch',
      'YKK AquaGuard Weather-Resistant Zipper',
      'Fits Aether One, Aether Pro & Flight Adapter'
    ]
  }
];

const BUNDLE_ITEMS = [
  {
    id: 'aether-one',
    name: 'Aether One ANC Headphones',
    subtitle: 'Obsidian Matte • Flagship ANC',
    priceUSD: 199
  },
  {
    id: 'charging-dock',
    name: 'Magnetic Qi2 Charging Dock',
    subtitle: 'Brushed Titanium • 15W Fast Stand',
    priceUSD: 59
  },
  {
    id: 'desk-mat',
    name: 'Acoustic Merino Desk Mat',
    subtitle: 'Charcoal Slate • 900×400mm Felt',
    priceUSD: 42
  }
];

const COMPARISON_ROWS = [
  {
    feature: 'Battery Life',
    aetherOne: '45 Hours (ANC On)',
    aetherPro: '65 Hours (ANC On)',
    isDifferent: true,
    proWinner: true
  },
  {
    feature: 'Driver Architecture',
    aetherOne: '40mm Beryllium-Coated Dynamic',
    aetherPro: '50mm Planar Magnetic Transducers',
    isDifferent: true,
    proWinner: true
  },
  {
    feature: 'Weight',
    aetherOne: '248g (Ultra-Light)',
    aetherPro: '265g (Reference Build)',
    isDifferent: true,
    proWinner: false
  },
  {
    feature: 'Spatial Audio',
    aetherOne: 'Stereo + Head Tracking',
    aetherPro: '360° Dynamic Spatial Audio',
    isDifferent: true,
    proWinner: true
  },
  {
    feature: 'Active Noise Cancellation',
    aetherOne: '-42 dB Hybrid ANC',
    aetherPro: '-48 dB Dual-Chip Adaptive ANC',
    isDifferent: true,
    proWinner: true
  },
  {
    feature: 'Chassis Material',
    aetherOne: 'Anodized 6061 Aluminum',
    aetherPro: 'Anodized 6061 Aluminum',
    isDifferent: false,
    proWinner: false
  },
  {
    feature: 'Connectivity',
    aetherOne: 'Bluetooth 5.4 + Lossless USB-C',
    aetherPro: 'Bluetooth 5.4 + Lossless USB-C',
    isDifferent: false,
    proWinner: false
  },
  {
    feature: 'Included Travel Case',
    aetherOne: 'Molded Felt Carry Case',
    aetherPro: 'Molded Felt Carry Case',
    isDifferent: false,
    proWinner: false
  }
];

const RATING_BREAKDOWN = [
  { stars: 5, percent: 88 },
  { stars: 4, percent: 9 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 }
];

const REVIEWS_DATA = [
  {
    id: 'rev-1',
    author: 'Rohan Malhotra',
    role: 'Principal Product Designer',
    persona: 'Designers & Developers',
    verified: true,
    productPurchased: 'Aether One • Brushed Titanium',
    rating: 5,
    date: '4 days ago',
    title: 'Dieter Rams minimalism meets genuinely reference-grade ANC',
    body: 'I wear headphones 8+ hours a day while designing in Figma. The clamping force on the Aether One is balanced to perfection, the tactile rotary volume wheel feels like a Leica camera dial, and the Brushed Titanium finish matches my MacBook Pro seamlessly.',
    helpful: 48
  },
  {
    id: 'rev-2',
    author: 'Claire Beaumont',
    role: 'Staff Systems Engineer',
    persona: 'Designers & Developers',
    verified: true,
    productPurchased: 'Studio Desk Bundle (3-Item)',
    rating: 5,
    date: '1 week ago',
    title: 'The Acoustic Desk Mat + Aether One transformed my home office',
    body: 'Grabbed the 3-piece desk bundle at 15% off. The 4mm merino wool mat completely removes hollow acoustic echo from my mechanical keyboard, and the Qi2 dock is heavy enough that you can pull your phone off one-handed without lifting the base.',
    helpful: 36
  },
  {
    id: 'rev-3',
    author: 'Arjun Deshmukh',
    role: 'Mastering Engineer & Producer',
    persona: 'Verified Buyers',
    verified: true,
    productPurchased: 'Aether Pro Reference Cans',
    rating: 5,
    date: '2 weeks ago',
    title: 'Planar magnetic speed with 65-hour wireless freedom',
    body: 'Sub-bass extension down to 10Hz without any mid-bass bloat. Being able to switch from Bluetooth 5.4 on flights to bit-perfect USB-C lossless in the studio makes the Aether Pro the most versatile pair of cans on my desk.',
    helpful: 29
  },
  {
    id: 'rev-4',
    author: 'Hannah Lindqvist',
    role: 'Creative Director, Studio Nord',
    persona: 'Designers & Developers',
    verified: true,
    productPurchased: 'Aether One • Dune Sand',
    rating: 5,
    date: '3 weeks ago',
    title: 'Dune Sand finish looks like a gallery sculpture on my desk',
    body: 'Every detail from the stitched inner headband to the zero-plastic molded pulp packaging screams craftsmanship. Battery life easily clears an entire transatlantic round-trip with ANC maxed out.',
    helpful: 22
  }
];

// ============================================================================
// MAIN STOREFRONT APPLICATION
// ============================================================================
export default function App() {
  // Theme: Warm Off-White (#FAFAF9) default + Deep Obsidian (#121214) toggle
  const [darkMode, setDarkMode] = useState(false);
  // Live Currency Switcher: 'USD' ($) or 'INR' (₹)
  const [currency, setCurrency] = useState('USD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Section 2: Hero Flagship Finish Customizer
  const [selectedFinishId, setSelectedFinishId] = useState('obsidian');
  const activeFinish = FINISHES.find((f) => f.id === selectedFinishId) || FINISHES[0];

  // Section 3: Build Your Desk Bundle Configurator
  const [selectedBundleIds, setSelectedBundleIds] = useState([
    'aether-one',
    'charging-dock',
    'desk-mat'
  ]);

  // Section 4: Filterable Product Catalog + Quick View Modal
  const [catalogCategory, setCatalogCategory] = useState('All Products');
  const [catalogSort, setCatalogSort] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewFinish, setQuickViewFinish] = useState('');

  // Section 5: Spec Comparison Toggle
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);

  // Section 6: Verified Buyer Reviews Filter & Helpful Votes
  const [reviewFilter, setReviewFilter] = useState('All Reviews');
  const [helpfulIds, setHelpfulIds] = useState({});

  // Section 7: Slide-Out Shopping Cart Drawer + Promo Code + Express Checkout Modal
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      key: 'aether-one-Obsidian Matte',
      productId: 'aether-one',
      name: 'Aether One ANC Headphones',
      variant: 'Obsidian Matte',
      finishId: 'obsidian',
      unitPriceUSD: 199,
      qty: 1,
      bundleDiscountPct: 0
    }
  ]);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null); // { code: 'WELCOME10', pct: 10 }
  const [promoError, setPromoError] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlacedId, setOrderPlacedId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Format USD or INR cleanly across the entire storefront
  const formatPrice = (usdAmount) => {
    if (currency === 'INR') {
      const inrValue = Math.round(usdAmount * INR_RATE);
      return `₹${inrValue.toLocaleString('en-IN')}`;
    }
    const hasDecimals = usdAmount % 1 !== 0;
    return `$${usdAmount.toLocaleString('en-US', {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2
    })}`;
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Add Single Item or Variant to Cart
  const addToCart = ({
    productId,
    name,
    variant,
    finishId = 'obsidian',
    unitPriceUSD,
    bundleDiscountPct = 0,
    openDrawer = true
  }) => {
    const itemKey = `${productId}-${variant}-${bundleDiscountPct}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId,
          name,
          variant,
          finishId,
          unitPriceUSD,
          qty: 1,
          bundleDiscountPct
        }
      ];
    });
    if (openDrawer) {
      setCartOpen(true);
    } else {
      triggerToast(`Added ${name} to bag`);
    }
  };

  // Bundle Configurator Calculations
  const bundleSelectedObjects = BUNDLE_ITEMS.filter((item) =>
    selectedBundleIds.includes(item.id)
  );
  const bundleRawSubtotalUSD = bundleSelectedObjects.reduce(
    (sum, item) => sum + item.priceUSD,
    0
  );
  const bundleDiscountPct =
    selectedBundleIds.length === 3 ? 15 : selectedBundleIds.length === 2 ? 10 : 0;
  const bundleSavingsUSD = Math.round((bundleRawSubtotalUSD * bundleDiscountPct) / 100);
  const bundleFinalTotalUSD = bundleRawSubtotalUSD - bundleSavingsUSD;

  const handleToggleBundleItem = (id) => {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddBundleToCart = () => {
    if (bundleSelectedObjects.length === 0) return;
    bundleSelectedObjects.forEach((item) => {
      addToCart({
        productId: item.id,
        name: item.name,
        variant:
          bundleDiscountPct > 0
            ? `Studio Bundle (${bundleDiscountPct}% Off)`
            : item.subtitle.split('•')[0].trim(),
        finishId: item.id === 'aether-one' ? 'obsidian' : 'titanium',
        unitPriceUSD: item.priceUSD,
        bundleDiscountPct,
        openDrawer: false
      });
    });
    setCartOpen(true);
  };

  // Cart Quantity & Promo Calculations
  const updateCartQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'WELCOME10') {
      setAppliedPromo({ code: 'WELCOME10', pct: 10 });
      setPromoError('');
      triggerToast('Promo WELCOME10 applied (10% off)');
    } else {
      setPromoError('Invalid code. Try WELCOME10 for 10% off.');
    }
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const cartSubtotalAfterBundleUSD = cartItems.reduce((sum, item) => {
    const discountedUnit = item.unitPriceUSD * (1 - item.bundleDiscountPct / 100);
    return sum + discountedUnit * item.qty;
  }, 0);

  const promoDiscountUSD = appliedPromo
    ? (cartSubtotalAfterBundleUSD * appliedPromo.pct) / 100
    : 0;

  const finalCartTotalUSD = Math.max(0, cartSubtotalAfterBundleUSD - promoDiscountUSD);

  // Free Express Shipping Threshold ($250 USD / ₹21,000)
  const FREE_SHIPPING_THRESHOLD_USD = 250;
  const remainingForFreeShippingUSD = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_USD - cartSubtotalAfterBundleUSD
  );
  const shippingProgressPct = Math.min(
    100,
    Math.round((cartSubtotalAfterBundleUSD / FREE_SHIPPING_THRESHOLD_USD) * 100)
  );

  // Filtered & Sorted Products
  const visibleProducts = useMemo(() => {
    const filtered =
      catalogCategory === 'All Products'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === catalogCategory);

    return [...filtered].sort((a, b) => {
      if (catalogSort === 'price-asc') return a.priceUSD - b.priceUSD;
      if (catalogSort === 'rating') return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
      return a.featuredRank - b.featuredRank;
    });
  }, [catalogCategory, catalogSort]);

  // Filtered Comparison Rows
  const visibleComparisonRows = showDifferencesOnly
    ? COMPARISON_ROWS.filter((row) => row.isDifferent)
    : COMPARISON_ROWS;

  // Filtered Reviews
  const visibleReviews =
    reviewFilter === 'All Reviews'
      ? REVIEWS_DATA
      : reviewFilter === 'Verified Buyers'
      ? REVIEWS_DATA.filter((r) => r.verified)
      : REVIEWS_DATA.filter((r) => r.persona === 'Designers & Developers');

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Editorial Luxury Tech Theme Tokens:
  // Warm Off-White (#FAFAF9) vs Deep Obsidian (#121214)
  const theme = darkMode
    ? {
        bg: 'bg-[#121214]',
        text: 'text-[#F4F4F5]',
        muted: 'text-[#A1A1AA]',
        subtle: 'text-[#71717A]',
        header: 'bg-[#121214]/85 border-[#27272A]',
        card: 'bg-[#18181B] border-[#27272A]',
        cardAlt: 'bg-[#1E1E22] border-[#2E2E34]',
        border: 'border-[#27272A]',
        pill: 'bg-[#1E1E22] border-[#2E2E34] text-zinc-200',
        primaryBtn: 'bg-[#F4F4F5] text-[#121214] hover:bg-white',
        input: 'bg-[#121214] border-[#2E2E34] text-white placeholder-zinc-500 focus:border-amber-500'
      }
    : {
        bg: 'bg-[#FAFAF9]',
        text: 'text-[#18181B]',
        muted: 'text-[#52525B]',
        subtle: 'text-[#71717A]',
        header: 'bg-[#FAFAF9]/85 border-[#E7E5E4]',
        card: 'bg-white border-[#E7E5E4] shadow-[0_2px_20px_rgba(0,0,0,0.03)]',
        cardAlt: 'bg-[#F5F5F4] border-[#E7E5E4]',
        border: 'border-[#E7E5E4]',
        pill: 'bg-[#F5F5F4] border-[#E7E5E4] text-zinc-800',
        primaryBtn: 'bg-[#18181B] text-[#FAFAF9] hover:bg-zinc-800',
        input: 'bg-white border-[#D6D3D1] text-[#18181B] placeholder-zinc-400 focus:border-amber-700'
      };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme.bg} ${theme.text} selection:bg-amber-600 selection:text-white`}>
      {/* Floating Micro-Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-medium shadow-2xl border border-white/15 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ====================================================================
          1. SMART E-COMMERCE HEADER + LIVE CURRENCY & CART COUNTER
      ==================================================================== */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 ${theme.header}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none">
              <rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="8"
                stroke={darkMode ? '#F4F4F5' : '#18181B'}
                strokeWidth="1.6"
              />
              <circle cx="16" cy="16" r="6.5" stroke="#D97706" strokeWidth="1.8" />
              <line x1="16" y1="5" x2="16" y2="9.5" stroke={darkMode ? '#F4F4F5' : '#18181B'} strokeWidth="1.6" />
            </svg>
            <div>
              <span className="font-bold tracking-tight text-base sm:text-lg block leading-none">
                Aether Studio
              </span>
              <span className={`text-[10px] uppercase tracking-[0.18em] block mt-0.5 ${theme.subtle}`}>
                Acoustic &amp; Desk
              </span>
            </div>
          </button>

          {/* Desktop Category Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {[
              { label: 'Headphones', id: 'hero-product' },
              { label: 'Desk Gear', id: 'catalog' },
              { label: 'Bundles', id: 'bundle-builder' },
              { label: 'Compare', id: 'compare-specs' },
              { label: 'Reviews', id: 'reviews' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`${theme.muted} hover:text-amber-600 transition-colors cursor-pointer`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Live Currency Switcher, Theme Toggle & Bag Badge */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Live Currency Switcher (USD $ / INR ₹) */}
            <div
              role="group"
              aria-label="Currency Switcher"
              className={`inline-flex items-center p-0.5 rounded-xl border text-xs font-semibold tabular-nums ${theme.cardAlt}`}
            >
              {['USD', 'INR'].map((curr) => {
                const active = currency === curr;
                return (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      active
                        ? darkMode
                          ? 'bg-[#F4F4F5] text-[#121214] shadow-sm'
                          : 'bg-[#18181B] text-white shadow-sm'
                        : `${theme.muted} hover:text-amber-600`
                    }`}
                  >
                    {curr === 'USD' ? 'USD $' : 'INR ₹'}
                  </button>
                );
              })}
            </div>

            {/* Warm Off-White / Deep Obsidian Mode Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle Light or Dark Mode"
              className={`p-2 rounded-xl border transition-all cursor-pointer ${theme.card} hover:border-amber-600/50`}
              title={darkMode ? 'Switch to Warm Off-White (#FAFAF9)' : 'Switch to Deep Obsidian (#121214)'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-700" />
              )}
            </button>

            {/* Shopping Bag Button with Live Item Count Badge */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open Shopping Bag"
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${theme.primaryBtn}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-amber-600 text-white">
                {totalBagCount}
              </span>
            </button>

            {/* Mobile Nav Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              className={`md:hidden p-2 rounded-xl border ${theme.card}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-4 pt-2 pb-4 border-t space-y-1.5 ${theme.header}`}>
            {[
              { label: 'Headphones', id: 'hero-product' },
              { label: 'Desk Gear', id: 'catalog' },
              { label: 'Bundles (Save 15%)', id: 'bundle-builder' },
              { label: 'Compare Specs', id: 'compare-specs' },
              { label: 'Reviews', id: 'reviews' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-amber-600/10"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          2. FLAGSHIP PRODUCT HERO (LIVE COLOR & FINISH CUSTOMIZER)
      ==================================================================== */}
      <section id="hero-product" className="pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Interactive Studio Product Showcase */}
            <div className="lg:col-span-6">
              <div
                style={{
                  boxShadow: `0 25px 70px -15px ${activeFinish.glow}`
                }}
                className={`relative rounded-3xl border p-6 sm:p-10 transition-all duration-500 overflow-hidden ${theme.card}`}
              >
                {/* Top Telemetry Strip */}
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                  <span className="px-2.5 py-1 rounded-full bg-amber-600/15 text-amber-600 dark:text-amber-400 font-semibold">
                    Edition 01 • Acoustic Series
                  </span>
                  <span className={theme.subtle}>SKU: {activeFinish.sku}</span>
                </div>

                {/* Interactive SVG Headphone Visual */}
                <div className="aspect-square max-w-[380px] mx-auto my-2 transition-transform duration-500 hover:scale-[1.03]">
                  <ProductArtworkSVG productId="aether-one" finishId={activeFinish.id} />
                </div>

                {/* Bottom Studio Spec Strip */}
                <div className={`pt-4 border-t flex items-center justify-between text-xs ${theme.border}`}>
                  <div>
                    <span className={theme.subtle}>Selected Finish: </span>
                    <span className="font-semibold">{activeFinish.name}</span>
                  </div>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                    ● In Stock — Ships in 24h
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Copy, Finish Swatches & Live Price */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400 font-semibold">
                  <span>Precision Audio &amp; Minimalist Desk Hardware</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06]">
                  Aether One ANC Headphones
                </h1>

                {/* Star Rating + Verified Reviews Link */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <button
                    onClick={() => scrollToSection('reviews')}
                    className={`text-sm font-medium underline-offset-4 hover:underline cursor-pointer ${theme.muted}`}
                  >
                    4.9 ★ • 1,240 reviews
                  </button>
                  <span className={`text-xs px-2 py-0.5 rounded-md border font-mono ${theme.pill}`}>
                    {activeFinish.sku}
                  </span>
                </div>
              </div>

              <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${theme.muted}`}>
                Machined from solid 6061 anodized aluminum with custom 40mm beryllium-coated drivers. Engineered for 45 hours of distraction-free deep work and studio-grade clarity.
              </p>

              {/* Live Price Display */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
                  {formatPrice(199)}
                </span>
                <span className={`text-xs font-medium ${theme.subtle}`}>
                  {currency === 'INR' ? 'Inclusive of GST • Free Express Delivery' : 'Free Express Shipping over $250'}
                </span>
              </div>

              {/* Interactive 3-Finish Swatch Customizer */}
              <div className={`p-5 rounded-2xl border space-y-3.5 ${theme.cardAlt}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider">
                    Finish: <span className="text-amber-600 dark:text-amber-400">{activeFinish.name}</span>
                  </span>
                  <span className={`font-mono ${theme.subtle}`}>{activeFinish.sku}</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {FINISHES.map((finish) => {
                    const isSelected = finish.id === activeFinish.id;
                    return (
                      <button
                        key={finish.id}
                        onClick={() => setSelectedFinishId(finish.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                          isSelected
                            ? darkMode
                              ? 'bg-[#18181B] border-amber-500 shadow-md'
                              : 'bg-white border-zinc-900 shadow-sm'
                            : `${theme.card} opacity-75 hover:opacity-100`
                        }`}
                      >
                        <span
                          style={{ backgroundColor: finish.swatch }}
                          className="w-5 h-5 rounded-full border border-black/20 shrink-0 shadow-inner"
                        />
                        <span className="text-xs font-semibold leading-tight">
                          {finish.name.split(' ')[0]}
                          <span className={`block text-[10px] font-normal ${theme.subtle}`}>
                            {finish.name.split(' ')[1]}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Add to Bag + Secondary Compare CTA */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() =>
                    addToCart({
                      productId: 'aether-one',
                      name: 'Aether One ANC Headphones',
                      variant: activeFinish.name,
                      finishId: activeFinish.id,
                      unitPriceUSD: 199,
                      openDrawer: true
                    })
                  }
                  className={`flex-1 py-4 px-6 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-lg ${theme.primaryBtn}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    Add to Bag — {formatPrice(199)}
                  </span>
                </button>

                <button
                  onClick={() => scrollToSection('compare-specs')}
                  className={`py-4 px-6 rounded-2xl font-semibold text-sm border transition-all cursor-pointer ${theme.card} hover:border-amber-600/50`}
                >
                  Compare Models
                </button>
              </div>

              {/* Micro-Guarantees */}
              <div className={`grid grid-cols-3 gap-3 pt-4 border-t text-xs ${theme.border} ${theme.muted}`}>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>2-Day Express Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>2-Year Studio Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>30-Day Home Audition</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. INTERACTIVE "BUILD YOUR DESK BUNDLE" CONFIGURATOR (AOV BOOSTER)
      ==================================================================== */}
      <section id="bundle-builder" className={`py-16 sm:py-24 border-t ${theme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-3xl border p-6 sm:p-10 lg:p-12 ${theme.card}`}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold">
                  Studio Ecosystem Configurator
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Build Your Desk Bundle
                </h2>
                <p className={`text-sm sm:text-base max-w-2xl ${theme.muted}`}>
                  Pair any 2 acoustic &amp; workspace essentials for <strong>10% off</strong>, or select all 3 to unlock <strong>15% instant bundle savings</strong> + Free Express Shipping.
                </p>
              </div>

              {/* Dynamic Savings Pill */}
              {bundleDiscountPct > 0 ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-semibold tabular-nums">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    Bundle Savings Unlocked: Save {formatPrice(bundleSavingsUSD)} ({bundleDiscountPct}% Off)
                  </span>
                </div>
              ) : (
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium ${theme.pill}`}>
                  <span>Select 2+ items to unlock up to 15% off</span>
                </div>
              )}
            </div>

            {/* 3 Interactive Bundle Item Check-Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {BUNDLE_ITEMS.map((item) => {
                const isChecked = selectedBundleIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleBundleItem(item.id)}
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleToggleBundleItem(item.id)}
                    className={`rounded-2xl border p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                      isChecked
                        ? darkMode
                          ? 'bg-[#1E1E24] border-amber-500 shadow-lg'
                          : 'bg-amber-50/40 border-zinc-900 shadow-sm'
                        : `${theme.cardAlt} opacity-65 hover:opacity-100`
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-amber-600 border-amber-600 text-white'
                              : `${theme.card} border-zinc-400`
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <span className="text-sm font-bold tabular-nums">
                          {formatPrice(item.priceUSD)}
                        </span>
                      </div>

                      <div className="h-36 w-full my-2">
                        <ProductArtworkSVG
                          productId={item.id}
                          finishId={item.id === 'aether-one' ? 'obsidian' : 'titanium'}
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-black/5 dark:border-white/10">
                      <h3 className="font-bold text-base">{item.name}</h3>
                      <p className={`text-xs mt-0.5 ${theme.muted}`}>{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Bundle Summary & One-Click Add Bar */}
            <div className={`p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${theme.cardAlt}`}>
              <div className="space-y-1">
                <div className={`text-xs font-medium ${theme.muted}`}>
                  {selectedBundleIds.length} of 3 studio pieces selected
                  {selectedBundleIds.length === 2 && (
                    <span className="ml-2 text-amber-600 dark:text-amber-400 font-semibold">
                      • Add 1 more item to upgrade from 10% to 15% off!
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                  <span className="text-2xl sm:text-3xl font-bold">
                    {formatPrice(bundleFinalTotalUSD)}
                  </span>
                  {bundleSavingsUSD > 0 && (
                    <>
                      <span className={`text-sm line-through ${theme.subtle}`}>
                        {formatPrice(bundleRawSubtotalUSD)}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        You save {formatPrice(bundleSavingsUSD)} ({bundleDiscountPct}% Off)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={handleAddBundleToCart}
                disabled={selectedBundleIds.length === 0}
                className={`py-3.5 px-7 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${theme.primaryBtn}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Add Bundle to Bag ({selectedBundleIds.length}{' '}
                  {selectedBundleIds.length === 1 ? 'Item' : 'Items'})
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. FILTERABLE PRODUCT CATALOG GRID + QUICK-VIEW MODAL
      ==================================================================== */}
      <section id="catalog" className={`py-16 sm:py-24 border-t ${theme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header + Category Filter Pills & Sort Dropdown */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold">
                Complete Collection
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Precision Audio &amp; Desk Objects
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Category Pills */}
              <div className={`inline-flex flex-wrap gap-1 p-1 rounded-2xl border ${theme.cardAlt}`}>
                {['All Products', 'Audio', 'Desk Setup', 'Accessories'].map((cat) => {
                  const active = catalogCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCatalogCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? darkMode
                            ? 'bg-[#F4F4F5] text-[#121214]'
                            : 'bg-[#18181B] text-white'
                          : `${theme.muted} hover:text-amber-600`
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Sort Dropdown */}
              <select
                value={catalogSort}
                onChange={(e) => setCatalogSort(e.target.value)}
                aria-label="Sort products"
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold outline-none cursor-pointer ${theme.card}`}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* 4-Column Responsive Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className={`group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${theme.card}`}
              >
                <div>
                  {/* Product Visual Stage */}
                  <div className={`relative aspect-square p-6 overflow-hidden ${theme.cardAlt}`}>
                    {product.badge && (
                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold bg-amber-600/15 text-amber-700 dark:text-amber-300 border border-amber-600/25">
                        {product.badge}
                      </span>
                    )}

                    {/* Quick View Trigger Button */}
                    <button
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewFinish(product.defaultFinish);
                      }}
                      aria-label={`Quick view ${product.name}`}
                      className={`absolute top-3.5 right-3.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer ${theme.card}`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    <div
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewFinish(product.defaultFinish);
                      }}
                      className="w-full h-full cursor-pointer transition-transform duration-500 group-hover:scale-105"
                    >
                      <ProductArtworkSVG
                        productId={product.id}
                        finishId={product.id === 'aether-one' ? 'obsidian' : 'titanium'}
                      />
                    </div>
                  </div>

                  {/* Product Card Info */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className={theme.subtle}>{product.category}</span>
                      <span className="font-medium flex items-center gap-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {product.rating} ({product.reviewsCount})
                      </span>
                    </div>

                    <h3
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewFinish(product.defaultFinish);
                      }}
                      className="font-bold text-base leading-snug cursor-pointer hover:text-amber-600 transition-colors"
                    >
                      {product.name}
                    </h3>

                    <p className={`text-xs leading-relaxed line-clamp-2 ${theme.muted}`}>
                      {product.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Price + Quick Add CTA */}
                <div className={`px-5 pb-5 pt-3 flex items-center justify-between gap-2 border-t ${theme.border}`}>
                  <span className="text-lg font-bold tabular-nums">
                    {formatPrice(product.priceUSD)}
                  </span>

                  <button
                    onClick={() =>
                      addToCart({
                        productId: product.id,
                        name: product.name,
                        variant: product.defaultFinish,
                        finishId: product.id === 'aether-one' ? 'obsidian' : 'titanium',
                        unitPriceUSD: product.priceUSD,
                        openDrawer: true
                      })
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${theme.primaryBtn}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Quick Add</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. INTERACTIVE SIDE-BY-SIDE SPEC COMPARISON (AETHER ONE VS PRO)
      ==================================================================== */}
      <section id="compare-specs" className={`py-16 sm:py-24 border-t ${theme.border}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold">
                Acoustic Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Aether One vs. Aether Pro
              </h2>
            </div>

            {/* Interactive "Show Differences Only" Toggle */}
            <label className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border text-xs font-semibold cursor-pointer select-none ${theme.card}`}>
              <span>Show Differences Only</span>
              <button
                type="button"
                role="switch"
                aria-checked={showDifferencesOnly}
                onClick={() => setShowDifferencesOnly((prev) => !prev)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                  showDifferencesOnly ? 'bg-amber-600' : 'bg-zinc-400 dark:bg-zinc-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    showDifferencesOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>

          <div className={`rounded-3xl border overflow-hidden ${theme.card}`}>
            {/* Table Header */}
            <div className={`grid grid-cols-12 p-5 sm:p-6 border-b items-center ${theme.cardAlt} ${theme.border}`}>
              <div className="col-span-4 text-xs font-mono uppercase tracking-wider font-semibold">
                Specification
              </div>
              <div className="col-span-4 text-center">
                <div className="font-bold text-sm sm:text-base">Aether One</div>
                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                  {formatPrice(199)}
                </div>
              </div>
              <div className="col-span-4 text-center">
                <div className="font-bold text-sm sm:text-base">Aether Pro</div>
                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                  {formatPrice(349)}
                </div>
              </div>
            </div>

            {/* Comparison Rows */}
            <div className="divide-y divide-stone-200 dark:divide-zinc-800">
              {visibleComparisonRows.map((row) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-12 px-5 py-4 sm:px-6 items-center text-xs sm:text-sm transition-colors ${
                    row.isDifferent && showDifferencesOnly
                      ? darkMode
                        ? 'bg-amber-500/[0.04]'
                        : 'bg-amber-50/50'
                      : ''
                  }`}
                >
                  <div className={`col-span-4 font-semibold ${theme.muted}`}>{row.feature}</div>
                  <div className="col-span-4 text-center font-medium px-2">{row.aetherOne}</div>
                  <div className="col-span-4 text-center font-semibold px-2">
                    <span
                      className={
                        row.proWinner ? 'text-amber-600 dark:text-amber-400' : ''
                      }
                    >
                      {row.aetherPro}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Comparison Quick-Add Bar */}
            <div className={`grid grid-cols-12 p-5 sm:p-6 border-t items-center gap-3 ${theme.cardAlt} ${theme.border}`}>
              <div className={`col-span-4 text-xs ${theme.subtle}`}>
                Both models include 2-year warranty
              </div>
              <div className="col-span-4 flex justify-center">
                <button
                  onClick={() =>
                    addToCart({
                      productId: 'aether-one',
                      name: 'Aether One ANC Headphones',
                      variant: 'Obsidian Matte',
                      finishId: 'obsidian',
                      unitPriceUSD: 199,
                      openDrawer: true
                    })
                  }
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${theme.card} hover:border-amber-600`}
                >
                  Add One ({formatPrice(199)})
                </button>
              </div>
              <div className="col-span-4 flex justify-center">
                <button
                  onClick={() =>
                    addToCart({
                      productId: 'aether-pro',
                      name: 'Aether Pro Reference Cans',
                      variant: 'Brushed Titanium',
                      finishId: 'titanium',
                      unitPriceUSD: 349,
                      openDrawer: true
                    })
                  }
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${theme.primaryBtn}`}
                >
                  Add Pro ({formatPrice(349)})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. VERIFIED BUYER REVIEWS & RATING BREAKDOWN
      ==================================================================== */}
      <section id="reviews" className={`py-16 sm:py-24 border-t ${theme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Rating Summary Breakdown */}
            <div className={`lg:col-span-4 rounded-3xl border p-6 sm:p-8 space-y-6 ${theme.card}`}>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold">
                  Community Impressions
                </span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-5xl font-bold tabular-nums">4.9</span>
                  <span className={`text-sm ${theme.muted}`}>out of 5.0</span>
                </div>
                <div className="flex items-center gap-1 text-amber-500 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className={`text-xs ml-2 ${theme.muted}`}>1,240 verified reviews</span>
                </div>
              </div>

              {/* 5★ to 1★ Percentage Bars */}
              <div className="space-y-2.5">
                {RATING_BREAKDOWN.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3 text-xs tabular-nums">
                    <span className="w-7 font-semibold">{item.stars}★</span>
                    <div className="flex-1 h-2 rounded-full bg-stone-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        style={{ width: `${item.percent}%` }}
                        className="h-full rounded-full bg-amber-500"
                      />
                    </div>
                    <span className={`w-9 text-right ${theme.subtle}`}>{item.percent}%</span>
                  </div>
                ))}
              </div>

              <div className={`pt-4 border-t text-xs ${theme.border} ${theme.muted}`}>
                98% of verified studio buyers recommend Aether One for daily deep-work sessions.
              </div>
            </div>

            {/* Right Filterable Customer Reviews */}
            <div className="lg:col-span-8 space-y-5">
              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className={`inline-flex flex-wrap gap-1.5 p-1 rounded-2xl border ${theme.cardAlt}`}>
                  {['All Reviews', 'Verified Buyers', 'Designers & Developers'].map((tab) => {
                    const active = reviewFilter === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setReviewFilter(tab)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? darkMode
                              ? 'bg-[#F4F4F5] text-[#121214]'
                              : 'bg-[#18181B] text-white'
                            : `${theme.muted} hover:text-amber-600`
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Review Cards */}
              <div className="space-y-4">
                {visibleReviews.map((review) => {
                  const isHelpful = !!helpfulIds[review.id];
                  return (
                    <article key={review.id} className={`rounded-2xl border p-6 space-y-3 ${theme.card}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex text-amber-500">
                            {[...Array(review.rating)].map((_, idx) => (
                              <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified Buyer
                          </span>
                        </div>
                        <span className={`text-xs ${theme.subtle}`}>{review.date}</span>
                      </div>

                      <h3 className="font-bold text-base">{review.title}</h3>
                      <p className={`text-sm leading-relaxed ${theme.muted}`}>{review.body}</p>

                      <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${theme.border}`}>
                        <div>
                          <span className="font-semibold">{review.author}</span>
                          <span className={theme.subtle}> • {review.role}</span>
                          <span className="ml-2 px-2 py-0.5 rounded bg-amber-600/10 text-amber-700 dark:text-amber-300 font-mono text-[11px]">
                            {review.productPurchased}
                          </span>
                        </div>

                        <button
                          onClick={() =>
                            setHelpfulIds((prev) => ({ ...prev, [review.id]: !prev[review.id] }))
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-medium cursor-pointer ${
                            isHelpful ? 'border-amber-600 text-amber-600' : `${theme.cardAlt} ${theme.muted}`
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>Helpful ({review.helpful + (isHelpful ? 1 : 0)})</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. CLEAN MULTI-COLUMN STORE FOOTER
      ==================================================================== */}
      <footer className={`border-t pt-14 pb-12 ${theme.border}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-stone-200 dark:border-zinc-800">
            <div className="col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-lg tracking-tight">Aether Studio</span>
              </div>
              <p className={`text-xs max-w-xs leading-relaxed ${theme.muted}`}>
                Precision acoustic hardware and tactile desk objects crafted from anodized 6061 aluminum, merino felt, and solid walnut.
              </p>
              <div className={`text-xs font-mono ${theme.subtle}`}>
                Active Currency: {currency === 'USD' ? 'USD ($)' : 'INR (₹ • 1 USD = ₹84)'}
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Shop</div>
              <ul className={`space-y-2 ${theme.muted}`}>
                <li><button onClick={() => scrollToSection('hero-product')} className="hover:text-amber-600 cursor-pointer">Aether One ANC</button></li>
                <li><button onClick={() => scrollToSection('compare-specs')} className="hover:text-amber-600 cursor-pointer">Aether Pro Reference</button></li>
                <li><button onClick={() => scrollToSection('bundle-builder')} className="hover:text-amber-600 cursor-pointer">Desk Bundles (15% Off)</button></li>
                <li><button onClick={() => scrollToSection('catalog')} className="hover:text-amber-600 cursor-pointer">All Desk Gear</button></li>
              </ul>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Studio &amp; Support</div>
              <ul className={`space-y-2 ${theme.muted}`}>
                <li><button onClick={() => scrollToSection('compare-specs')} className="hover:text-amber-600 cursor-pointer">Acoustic Specs</button></li>
                <li><button onClick={() => scrollToSection('reviews')} className="hover:text-amber-600 cursor-pointer">Verified Reviews</button></li>
                <li><span>2-Year Global Warranty</span></li>
                <li><span>30-Day Home Audition</span></li>
              </ul>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider">Legal</div>
              <ul className={`space-y-2 ${theme.muted}`}>
                <li><span>Privacy Policy</span></li>
                <li><span>Terms of Sale</span></li>
                <li><span>Shipping &amp; Returns</span></li>
                <li><span>Sustainability Report</span></li>
              </ul>
            </div>
          </div>

          <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${theme.subtle}`}>
            <div>© {new Date().getFullYear()} Aether Studio Hardware Inc. All rights reserved.</div>
            <div className="font-medium">
              Designed &amp; Engineered by{' '}
              <span className="text-amber-600 dark:text-amber-400 font-semibold">Vikash Kumar</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          PRODUCT QUICK-VIEW MODAL
      ==================================================================== */}
      {quickViewProduct && (
        <div
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl rounded-3xl border overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 ${theme.card}`}
          >
            <div className={`md:col-span-5 p-6 flex items-center justify-center ${theme.cardAlt}`}>
              <div className="w-full max-w-[260px] aspect-square">
                <ProductArtworkSVG
                  productId={quickViewProduct.id}
                  finishId={
                    quickViewFinish === 'Brushed Titanium'
                      ? 'titanium'
                      : quickViewFinish === 'Dune Sand'
                      ? 'dune'
                      : 'obsidian'
                  }
                />
              </div>
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold">
                      {quickViewProduct.category}
                    </span>
                    <h3 className="text-2xl font-bold mt-0.5">{quickViewProduct.name}</h3>
                  </div>
                  <button
                    onClick={() => setQuickViewProduct(null)}
                    className={`p-2 rounded-xl border cursor-pointer ${theme.cardAlt}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <span className="text-2xl font-bold tabular-nums">
                    {formatPrice(quickViewProduct.priceUSD)}
                  </span>
                  <span className="text-xs font-medium flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)
                  </span>
                </div>

                <p className={`text-sm mt-3 leading-relaxed ${theme.muted}`}>
                  {quickViewProduct.tagline}
                </p>

                {/* Finish Selector inside Quick View */}
                {quickViewProduct.finishes.length > 1 && (
                  <div className="mt-4">
                    <div className="text-xs font-semibold mb-2">Finish: {quickViewFinish}</div>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.finishes.map((fin) => (
                        <button
                          key={fin}
                          onClick={() => setQuickViewFinish(fin)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                            quickViewFinish === fin
                              ? 'border-amber-600 bg-amber-600/10 text-amber-700 dark:text-amber-300'
                              : theme.cardAlt
                          }`}
                        >
                          {fin}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Spec List */}
                <ul className="mt-4 space-y-2 text-xs">
                  {quickViewProduct.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className={theme.muted}>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  addToCart({
                    productId: quickViewProduct.id,
                    name: quickViewProduct.name,
                    variant: quickViewFinish || quickViewProduct.defaultFinish,
                    finishId:
                      quickViewFinish === 'Brushed Titanium'
                        ? 'titanium'
                        : quickViewFinish === 'Dune Sand'
                        ? 'dune'
                        : 'obsidian',
                    unitPriceUSD: quickViewProduct.priceUSD,
                    openDrawer: true
                  });
                  setQuickViewProduct(null);
                }}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer ${theme.primaryBtn}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag — {formatPrice(quickViewProduct.priceUSD)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SLIDE-OUT SHOPPING CART DRAWER (FREE SHIPPING BAR + PROMO WELCOME10)
      ==================================================================== */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md h-full border-l flex flex-col justify-between shadow-2xl ${theme.bg} ${theme.border}`}
          >
            {/* Drawer Header + Free Express Shipping Progress Bar */}
            <div>
              <div className={`px-6 py-4 border-b flex items-center justify-between ${theme.border}`}>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-amber-600" />
                  <span className="font-bold text-base">Your Bag ({totalBagCount})</span>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close Cart"
                  className={`p-2 rounded-xl border cursor-pointer ${theme.cardAlt}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Express Shipping Progress Bar */}
              <div className={`px-6 py-3.5 border-b space-y-2 ${theme.cardAlt} ${theme.border}`}>
                <div className="flex items-center justify-between text-xs font-medium tabular-nums">
                  {remainingForFreeShippingUSD === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" /> Free Express Shipping Unlocked!
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(remainingForFreeShippingUSD)}</strong> more for{' '}
                      <strong>Free Express Shipping</strong>
                    </span>
                  )}
                  <span className="font-mono text-[11px]">{shippingProgressPct}%</span>
                </div>

                <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                    style={{ width: `${shippingProgressPct}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      remainingForFreeShippingUSD === 0 ? 'bg-emerald-500' : 'bg-amber-600'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <ShoppingBag className={`w-10 h-10 ${theme.subtle}`} />
                  <div className="font-bold">Your bag is empty</div>
                  <p className={`text-xs max-w-xs ${theme.muted}`}>
                    Explore our anodized headphones or build a 3-piece desk bundle to unlock 15% savings.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => {
                  const effectiveUnitUSD =
                    item.unitPriceUSD * (1 - item.bundleDiscountPct / 100);
                  return (
                    <div
                      key={item.key}
                      className={`p-3.5 rounded-2xl border flex gap-3.5 items-center ${theme.card}`}
                    >
                      <div className={`w-16 h-16 rounded-xl p-1.5 shrink-0 ${theme.cardAlt}`}>
                        <ProductArtworkSVG
                          productId={item.productId}
                          finishId={item.finishId}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-xs sm:text-sm truncate">{item.name}</h4>
                          <button
                            onClick={() => removeCartItem(item.key)}
                            aria-label="Remove item"
                            className={`p-1 hover:text-rose-500 cursor-pointer ${theme.subtle}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className={`text-[11px] truncate ${theme.muted}`}>{item.variant}</div>

                        <div className="flex items-center justify-between mt-2.5">
                          {/* Quantity Stepper */}
                          <div className={`inline-flex items-center rounded-lg border ${theme.cardAlt}`}>
                            <button
                              onClick={() => updateCartQty(item.key, -1)}
                              className="p-1.5 hover:text-amber-600 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateCartQty(item.key, 1)}
                              className="p-1.5 hover:text-amber-600 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right tabular-nums">
                            <span className="font-bold text-sm">
                              {formatPrice(effectiveUnitUSD * item.qty)}
                            </span>
                            {item.bundleDiscountPct > 0 && (
                              <span className={`block text-[10px] line-through ${theme.subtle}`}>
                                {formatPrice(item.unitPriceUSD * item.qty)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Footer: Promo Code (WELCOME10) + Totals + Express Checkout */}
            {cartItems.length > 0 && (
              <div className={`p-6 border-t space-y-4 ${theme.cardAlt} ${theme.border}`}>
                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try WELCOME10)"
                      className={`flex-1 px-3.5 py-2 rounded-xl border text-xs font-mono uppercase outline-none ${theme.input}`}
                    />
                    <button
                      type="submit"
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${theme.card} hover:border-amber-600`}
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-[11px] text-rose-500">{promoError}</p>}
                  {!appliedPromo && (
                    <button
                      type="button"
                      onClick={() => {
                        setPromoInput('WELCOME10');
                        setAppliedPromo({ code: 'WELCOME10', pct: 10 });
                        setPromoError('');
                      }}
                      className="text-[11px] text-amber-600 dark:text-amber-400 underline cursor-pointer"
                    >
                      Click to apply WELCOME10 for 10% off
                    </button>
                  )}
                </form>

                {/* Itemized Order Summary */}
                <div className="space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between">
                    <span className={theme.muted}>Subtotal</span>
                    <span className="font-semibold">{formatPrice(cartSubtotalAfterBundleUSD)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span>Promo ({appliedPromo.code} • 10% Off)</span>
                      <span>-{formatPrice(promoDiscountUSD)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className={theme.muted}>Express Shipping</span>
                    <span className="font-semibold">
                      {remainingForFreeShippingUSD === 0 ? 'FREE' : formatPrice(15)}
                    </span>
                  </div>

                  <div className={`flex justify-between pt-2 border-t text-base font-bold ${theme.border}`}>
                    <span>Estimated Total</span>
                    <span>
                      {formatPrice(
                        finalCartTotalUSD + (remainingForFreeShippingUSD === 0 ? 0 : 15)
                      )}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    setOrderPlacedId(null);
                    setCheckoutOpen(true);
                  }}
                  className={`w-full py-3.5 px-5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer ${theme.primaryBtn}`}
                >
                  <Lock className="w-4 h-4" />
                  <span>Proceed to Express Checkout</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ====================================================================
          SIMULATED EXPRESS CHECKOUT PREVIEW MODAL
      ==================================================================== */}
      {checkoutOpen && (
        <div
          onClick={() => setCheckoutOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-2xl ${theme.card}`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-base">Aether Express Checkout</span>
              </div>
              <button
                onClick={() => setCheckoutOpen(false)}
                className={`p-1.5 rounded-xl border cursor-pointer ${theme.cardAlt}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {orderPlacedId ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <div className="text-xs font-mono uppercase tracking-widest text-amber-600">
                  Order Confirmed • #{orderPlacedId}
                </div>
                <h3 className="text-2xl font-bold">Thank you for your studio order!</h3>
                <p className={`text-xs max-w-sm mx-auto leading-relaxed ${theme.muted}`}>
                  Your precision acoustic hardware is being prepared for 2-Day Express Dispatch. A digital receipt and tracking link have been generated.
                </p>
                <button
                  onClick={() => {
                    setCheckoutOpen(false);
                    setCartItems([]);
                    setAppliedPromo(null);
                  }}
                  className={`px-6 py-3 rounded-xl text-xs font-semibold cursor-pointer ${theme.primaryBtn}`}
                >
                  Continue Exploring Store
                </button>
              </div>
            ) : (
              <div className="pt-5 space-y-5">
                {/* Order Summary Box */}
                <div className={`p-4 rounded-2xl border space-y-2 text-xs tabular-nums ${theme.cardAlt}`}>
                  <div className="font-bold uppercase tracking-wider text-[11px] mb-2">
                    Order Summary ({totalBagCount} {totalBagCount === 1 ? 'item' : 'items'})
                  </div>
                  {cartItems.map((item) => (
                    <div key={item.key} className="flex justify-between">
                      <span className={theme.muted}>
                        {item.qty}× {item.name} ({item.variant})
                      </span>
                      <span className="font-semibold">
                        {formatPrice(
                          item.unitPriceUSD * (1 - item.bundleDiscountPct / 100) * item.qty
                        )}
                      </span>
                    </div>
                  ))}
                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-{formatPrice(promoDiscountUSD)}</span>
                    </div>
                  )}
                  <div className={`flex justify-between pt-2 border-t font-bold text-sm ${theme.border}`}>
                    <span>Total Charged ({currency})</span>
                    <span>
                      {formatPrice(
                        finalCartTotalUSD + (remainingForFreeShippingUSD === 0 ? 0 : 15)
                      )}
                    </span>
                  </div>
                </div>

                {/* Simulated Express Payment Methods */}
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold">Express Payment Method</div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${theme.cardAlt} border-amber-600`}>
                      <CreditCard className="w-4 h-4 text-amber-600" />
                      <span>Apple Pay / Card •••• 4242</span>
                    </div>
                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${theme.cardAlt}`}>
                      <Truck className="w-4 h-4 text-emerald-500" />
                      <span>2-Day Express Insured</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setOrderPlacedId(`ATH-${Math.floor(1000 + Math.random() * 9000)}`)}
                  className={`w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer ${theme.primaryBtn}`}
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    Complete Demo Order •{' '}
                    {formatPrice(
                      finalCartTotalUSD + (remainingForFreeShippingUSD === 0 ? 0 : 15)
                    )}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}