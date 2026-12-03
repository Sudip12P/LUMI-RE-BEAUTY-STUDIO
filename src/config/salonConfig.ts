/**
 * Centralized Editable Configuration for Lumière Beauty Studio
 * ------------------------------------------------------------
 * Edit this single file to customize salon branding, services, sample prices,
 * contact details, opening hours, gallery items, social links, and maps URL
 * for any real salon client.
 *
 * NOTE: All business details, hours, prices, and testimonials below are
 * clearly marked as fictional portfolio demonstration content created for
 * Digital Gallery.
 */

export interface ServiceItem {
  name: string;
  samplePrice: string;
  duration: string;
  note?: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image: string;
  imageClassName?: string;
  services: ServiceItem[];
}

export interface SignatureExperience {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageClassName?: string;
  preferredServiceValue: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageClassName?: string;
  aspectClass?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  serviceRef: string;
  demoLabel: string;
}

export interface OpeningHourRow {
  day: string;
  hours: string;
}

export interface SocialLink {
  name: 'Instagram' | 'Facebook' | 'Pinterest' | 'YouTube';
  handle: string;
  url: string;
}

export const SALON_IMAGES = {
  salonInterior: '/src/assets/images/hero_luxury_salon_1796273004571.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1796273005634.jpg',
  skincareFacial: '/src/assets/images/service_skincare_facial_1796273006247.jpg',
  bridalMakeup: '/src/assets/images/service_bridal_makeup_1796273007322.jpg',
  nailsManicure: '/src/assets/images/service_nails_manicure_1796273008614.jpg',
  wellnessSpa: '/src/assets/images/studio_wellness_spa_1796273009354.jpg',
} as const;

export const salonConfig = {
  brand: {
    name: 'LUMIÈRE BEAUTY STUDIO',
    shortName: 'LUMIÈRE',
    monogram: 'L',
    tagline: 'Beauty. Elegance. Confidence.',
    businessType: 'Premium Beauty Salon & Wellness Studio',
    portfolioNotice:
      'Portfolio Demonstration Website created for Digital Gallery. All business details, sample prices, opening hours, and reviews are illustrative demonstration content and can be fully customized for real salon clients.',
    shortFooterDescription:
      'A serene luxury beauty sanctuary bringing together personalised hair, skin, makeup, nail, and relaxation rituals in a calm, welcoming atmosphere.',
    copyrightHolder: 'Lumière Beauty Studio · Portfolio Demonstration for Digital Gallery',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Our Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    kicker: 'Welcome to Lumière Beauty Studio',
    headline: 'Discover Your Natural Elegance.',
    supportingText:
      'Experience personalised beauty services, expert care and a relaxing atmosphere designed to bring out your confidence.',
    primaryCta: { label: 'Explore Our Services', href: '#services' },
    secondaryCta: { label: 'Book an Appointment', href: '#booking' },
    image: SALON_IMAGES.salonInterior,
    // Cropped cleanly toward the arched mirrors & sunlit lounge area
    imageClassName: 'object-left scale-[1.16] origin-left',
  },

  about: {
    kicker: 'Our Philosophy',
    headline: 'Where Beauty Meets Elegance.',
    description:
      'At Lumière Beauty Studio, we believe beauty is personal. Our studio brings together modern beauty services, thoughtful care and a welcoming atmosphere to create a comfortable beauty experience.',
    secondaryNote:
      'Every visit is unhurried and tailored to your preferences, from quiet consultations to refined finishing touches inside our sunlit studio.',
    image: SALON_IMAGES.wellnessSpa,
    highlights: [
      {
        title: 'Personalised Beauty Experience',
        description:
          'Thoughtful consultations tailored to your individual style, comfort, and occasion.',
      },
      {
        title: 'Modern Beauty Services',
        description:
          'Contemporary hair, skin, makeup, nail, and wellness treatments curated under one roof.',
      },
      {
        title: 'Relaxing Studio Environment',
        description:
          'A calm, sunlit sanctuary designed to help you pause, unwind, and feel completely at ease.',
      },
    ],
  },

  servicesSection: {
    kicker: 'Curated Menu',
    headline: 'Beauty Services Designed Around You.',
    subtitle:
      'Explore our six signature service categories. All listed treatments and guide prices are editable sample demonstration offerings and may be tailored to each studio.',
    disclaimer:
      'Sample service menu for portfolio demonstration. Actual treatment availability and pricing vary by studio.',
    categories: [
      {
        id: 'hair-styling',
        number: '01',
        title: 'Hair Styling & Care',
        shortDescription:
          'Tailored cuts, dimensional colour, glossy smoothening, and restorative hair spa rituals designed for healthy movement and shine.',
        image: SALON_IMAGES.hairStyling,
        imageClassName: 'object-top',
        services: [
          { name: 'Haircut & Styling', samplePrice: 'From $65', duration: '60 min' },
          { name: 'Hair Spa', samplePrice: 'From $85', duration: '60 min' },
          { name: 'Hair Smoothening', samplePrice: 'From $180', duration: '150 min' },
          { name: 'Hair Colouring', samplePrice: 'From $120', duration: '120 min' },
          { name: 'Hair Treatment', samplePrice: 'From $95', duration: '60 min' },
        ],
      },
      {
        id: 'skin-care',
        number: '02',
        title: 'Skin Care & Facials',
        shortDescription:
          'Gentle, restorative facial treatments formulated to cleanse, hydrate, and refresh your complexion in quiet serenity.',
        image: SALON_IMAGES.skincareFacial,
        imageClassName: 'object-center',
        services: [
          { name: 'Classic Facial', samplePrice: 'From $75', duration: '50 min' },
          { name: 'Deep Cleansing Facial', samplePrice: 'From $95', duration: '60 min' },
          { name: 'Hydrating Facial', samplePrice: 'From $105', duration: '60 min' },
          { name: 'Skin Rejuvenation Treatments', samplePrice: 'From $135', duration: '75 min' },
        ],
      },
      {
        id: 'makeup-beauty',
        number: '03',
        title: 'Makeup & Beauty',
        shortDescription:
          'Refined, luminous makeup artistry tailored for weddings, engagements, celebrations, and editorial occasions.',
        image: SALON_IMAGES.bridalMakeup,
        imageClassName: 'object-top',
        services: [
          { name: 'Party Makeup', samplePrice: 'From $110', duration: '60 min' },
          { name: 'Bridal Makeup', samplePrice: 'From $320', duration: '150 min' },
          { name: 'Engagement Makeup', samplePrice: 'From $195', duration: '90 min' },
          { name: 'Professional Makeup', samplePrice: 'From $140', duration: '75 min' },
        ],
      },
      {
        id: 'nails-manicure',
        number: '04',
        title: 'Nails & Manicure',
        shortDescription:
          'Detailed hand and foot care paired with sheer neutral finishes, long-wear gel polish, and minimalist nail art.',
        image: SALON_IMAGES.nailsManicure,
        imageClassName: 'object-center',
        services: [
          { name: 'Manicure', samplePrice: 'From $40', duration: '45 min' },
          { name: 'Pedicure', samplePrice: 'From $55', duration: '55 min' },
          { name: 'Gel Nails', samplePrice: 'From $70', duration: '60 min' },
          { name: 'Nail Art', samplePrice: 'From $25', duration: '30 min' },
        ],
      },
      {
        id: 'waxing-grooming',
        number: '05',
        title: 'Waxing & Grooming',
        shortDescription:
          'Thoughtful, comfortable waxing, brow architecture, threading, and essential grooming performed with calm precision.',
        image: SALON_IMAGES.salonInterior,
        imageClassName: 'object-left scale-[1.22] origin-left',
        services: [
          { name: 'Full Body Waxing', samplePrice: 'From $115', duration: '75 min' },
          { name: 'Eyebrow Shaping', samplePrice: 'From $22', duration: '20 min' },
          { name: 'Threading', samplePrice: 'From $18', duration: '15 min' },
          { name: 'Basic Grooming', samplePrice: 'From $45', duration: '40 min' },
        ],
      },
      {
        id: 'spa-relaxation',
        number: '06',
        title: 'Spa & Relaxation',
        shortDescription:
          'Unhurried body spa rituals and soothing massages designed to ease tension and restore quiet balance.',
        image: SALON_IMAGES.wellnessSpa,
        imageClassName: 'object-center',
        services: [
          { name: 'Relaxing Massage', samplePrice: 'From $95', duration: '60 min' },
          { name: 'Head Massage', samplePrice: 'From $45', duration: '30 min' },
          { name: 'Body Spa', samplePrice: 'From $145', duration: '90 min' },
          { name: 'Relaxation Treatments', samplePrice: 'From $120', duration: '75 min' },
        ],
      },
    ] as ServiceCategory[],
  },

  signatureExperiences: {
    kicker: 'Signature Rituals',
    headline: 'Indulge in Our Signature Experiences.',
    subtitle:
      'Three unhurried, multi-step studio experiences crafted for moments that deserve extra care.',
    items: [
      {
        id: 'luxury-hair-transformation',
        number: '01',
        title: 'Luxury Hair Transformation',
        subtitle: 'Cut · Gloss · Restorative Spa',
        description:
          'A complete bespoke consultation paired with precision cutting, nourishing hair spa therapy, and a luminous signature blowout crafted for effortless movement.',
        image: SALON_IMAGES.hairStyling,
        imageClassName: 'object-top',
        preferredServiceValue: 'Hair Styling & Care — Luxury Hair Transformation',
      },
      {
        id: 'glow-facial-experience',
        number: '02',
        title: 'Glow Facial Experience',
        subtitle: 'Cleanse · Botanical Hydration · Sculpt',
        description:
          'A deeply soothing multi-step facial ritual combining gentle exfoliation, hydrating serums, and tranquil facial massage to leave skin feeling fresh and luminous.',
        image: SALON_IMAGES.skincareFacial,
        imageClassName: 'object-center',
        preferredServiceValue: 'Skin Care & Facials — Glow Facial Experience',
      },
      {
        id: 'bridal-beauty-experience',
        number: '03',
        title: 'Bridal Beauty Experience',
        subtitle: 'Consultation · Timeless Artistry · Styling',
        description:
          'Designed for your most photographed moments—personalised bridal makeup and hair artistry created to highlight your natural radiance with timeless grace.',
        image: SALON_IMAGES.bridalMakeup,
        imageClassName: 'object-top',
        preferredServiceValue: 'Makeup & Beauty — Bridal Beauty Experience',
      },
    ] as SignatureExperience[],
  },

  whyChooseUs: {
    kicker: 'The Lumière Standard',
    headline: 'Your Beauty Deserves Thoughtful Care.',
    pillars: [
      {
        id: 'personalised-attention',
        icon: 'HeartHandshake',
        title: 'Personalised Attention',
        description:
          'Every session begins by listening closely to your preferences, comfort, and desired look so each treatment feels uniquely yours.',
      },
      {
        id: 'modern-beauty-services',
        icon: 'Sparkles',
        title: 'Modern Beauty Services',
        description:
          'A curated menu spanning hair, skin, makeup, nail care, grooming, and spa relaxation tailored for contemporary lifestyles.',
      },
      {
        id: 'comfortable-environment',
        icon: 'Sun',
        title: 'Comfortable Environment',
        description:
          'Soft natural light, quiet interiors, and warm hospitality come together to make every appointment a peaceful pause in your day.',
      },
      {
        id: 'attention-to-detail',
        icon: 'Feather',
        title: 'Attention to Detail',
        description:
          'From the calm ambience at arrival to the final mirror check, thoughtful precision guides every step of your studio visit.',
      },
    ],
  },

  gallery: {
    kicker: 'Visual Portfolio',
    headline: 'A Glimpse Into Our World.',
    subtitle:
      'Step through the textures, warm light, and quiet artistry of Lumière Beauty Studio. Select any photograph to view in full detail.',
    items: [
      {
        id: 'luxury-salon-interior',
        title: 'Luxury Salon Interior',
        category: 'Interior',
        caption: 'Arched travertine mirrors, walnut styling stations, and sunlit linen drapery.',
        image: SALON_IMAGES.salonInterior,
        imageClassName: 'object-left scale-[1.2] origin-left',
      },
      {
        id: 'hair-styling',
        title: 'Hair Styling',
        category: 'Hair',
        caption: 'Soft glossy waves and natural movement finished in warm natural light.',
        image: SALON_IMAGES.hairStyling,
        imageClassName: 'object-top',
      },
      {
        id: 'professional-makeup',
        title: 'Professional Makeup',
        category: 'Makeup',
        caption: 'Luminous skin, subtle champagne tones, and understated bridal elegance.',
        image: SALON_IMAGES.bridalMakeup,
        imageClassName: 'object-top',
      },
      {
        id: 'facial-treatments',
        title: 'Facial Treatments',
        category: 'Skin Care',
        caption: 'Tranquil botanical skincare rituals inside our private sunlit treatment suite.',
        image: SALON_IMAGES.skincareFacial,
        imageClassName: 'object-center',
      },
      {
        id: 'nail-art',
        title: 'Nail Art',
        category: 'Nails',
        caption: 'Sheer milky ivory finishes accented with delicate brushed gold leaf detail.',
        image: SALON_IMAGES.nailsManicure,
        imageClassName: 'object-center',
      },
      {
        id: 'manicure-pedicure',
        title: 'Manicure & Pedicure',
        category: 'Nails',
        caption: 'Unhurried hand and nail rituals presented with calm precision and neutral palettes.',
        image: SALON_IMAGES.nailsManicure,
        imageClassName: 'object-left scale-[1.18] origin-bottom-left',
      },
      {
        id: 'beauty-studio-reception',
        title: 'Beauty Studio Reception',
        category: 'Studio',
        caption: 'Warm walnut tones, sculpted lounge seating, and an inviting arrival atmosphere.',
        image: SALON_IMAGES.salonInterior,
        imageClassName: 'object-center scale-[1.25] origin-bottom',
      },
      {
        id: 'elegant-salon-spaces',
        title: 'Elegant Salon Spaces',
        category: 'Sanctuary',
        caption: 'Our quiet relaxation sanctuary with organic linen, travertine stone, and soft candlelight.',
        image: SALON_IMAGES.wellnessSpa,
        imageClassName: 'object-center',
      },
    ] as GalleryItem[],
  },

  studio: {
    kicker: 'Our Sanctuary',
    headline: 'Step Into a World of Relaxation.',
    description:
      'A welcoming beauty space where you can take a moment for yourself and enjoy personalised beauty experiences.',
    ctaLabel: 'Discover Our Studio',
    ctaHref: '#booking',
    image: SALON_IMAGES.wellnessSpa,
    details: [
      'Private Facial & Spa Suites',
      'Sunlit Hair & Styling Lounge',
      'Quiet Bridal Preparation Corner',
    ],
  },

  testimonials: {
    kicker: 'Guest Impressions',
    headline: 'Kind Words & Beautiful Experiences.',
    demoNotice:
      'Sample Demonstration Content — The passages below are illustrative placeholders created for Digital Gallery and are designed to be replaced with genuine client reviews once permission is obtained.',
    items: [
      {
        id: 'sample-1',
        quote:
          'From the moment I stepped inside, the quiet atmosphere and thoughtful consultation made the afternoon feel like a true retreat. My hair felt lighter, healthier, and effortlessly styled.',
        author: 'Sample Client A.',
        serviceRef: 'Hair Styling & Care',
        demoLabel: 'Sample Demonstration Content',
      },
      {
        id: 'sample-2',
        quote:
          'The hydrating facial suite was peaceful and completely unhurried. Every detail—from the warm linens to the gentle skincare approach—left me feeling refreshed and confident.',
        author: 'Sample Client B.',
        serviceRef: 'Skin Care & Facials',
        demoLabel: 'Sample Demonstration Content',
      },
      {
        id: 'sample-3',
        quote:
          'I wanted soft, natural bridal makeup that still felt like myself. The studio team listened carefully and created a timeless look that stayed comfortable throughout the celebration.',
        author: 'Sample Client C.',
        serviceRef: 'Makeup & Beauty',
        demoLabel: 'Sample Demonstration Content',
      },
    ] as TestimonialItem[],
  },

  openingHours: {
    kicker: 'Studio Hours',
    headline: 'We Look Forward to Welcoming You.',
    subtitle:
      'Plan your visit at a time that suits your schedule. Appointment enquiries are welcome throughout the week.',
    demoNote: 'Sample demonstration hours — easily editable in salonConfig.ts.',
    schedule: [
      { day: 'Monday', hours: '10 AM – 8 PM' },
      { day: 'Tuesday', hours: '10 AM – 8 PM' },
      { day: 'Wednesday', hours: '10 AM – 8 PM' },
      { day: 'Thursday', hours: '10 AM – 8 PM' },
      { day: 'Friday', hours: '10 AM – 8 PM' },
      { day: 'Saturday', hours: '10 AM – 8 PM' },
      { day: 'Sunday', hours: '11 AM – 6 PM' },
    ] as OpeningHourRow[],
  },

  booking: {
    kicker: 'Appointment Enquiry',
    headline: 'Your Beauty Appointment Starts Here.',
    supportingText:
      'Get in touch with us to enquire about your preferred beauty service and appointment.',
    enquiryNotice:
      'Please note: Submitting this form prepares a WhatsApp appointment enquiry and does not automatically confirm a booking. The studio team will confirm availability directly with you.',
    preferredTimes: [
      '10:00 AM – 11:30 AM',
      '11:30 AM – 1:00 PM',
      '1:00 PM – 3:00 PM',
      '3:00 PM – 5:00 PM',
      '5:00 PM – 7:00 PM',
      'Evening (Subject to Hours)',
    ],
  },

  contact: {
    kicker: 'Location & Enquiries',
    headline: 'Visit Our Beauty Studio.',
    subtitle:
      'All contact details below are editable demonstration placeholders ready to be customized with your studio’s real address, phone number, WhatsApp number, and map location.',
    demoBadgeText: 'Editable Demonstration Placeholders',
    addressLabel: '[Salon Street Address, Suite / Floor, City, Postal Code — Sample Placeholder]',
    addressSecondary: 'Available for customization across India, USA, UK, Canada & international locations',
    phoneDisplay: '+00 (000) 000-0000 [Sample]',
    phoneHref: 'tel:+00000000000',
    whatsappDisplay: '+00 00000 00000 [Sample]',
    // Configure digits only (country code + number, no + or spaces) for live client deployment
    whatsappNumber: '15550199000',
    email: 'enquiries@lumiere-demo-studio.example',
    googleMapsUrl: 'https://maps.google.com/?q=Beauty+Salon+Wellness+Studio',
  },

  socialLinks: [
    { name: 'Instagram', handle: '@lumiere.demo', url: 'https://instagram.com' },
    { name: 'Pinterest', handle: 'lumiere.demo', url: 'https://pinterest.com' },
    { name: 'Facebook', handle: 'LumiereBeautyDemo', url: 'https://facebook.com' },
    { name: 'YouTube', handle: 'LumiereStudioDemo', url: 'https://youtube.com' },
  ] as SocialLink[],
};

/**
 * Generates a prefilled WhatsApp enquiry URL from form fields.
 */
export function buildWhatsAppEnquiryUrl(params: {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message?: string;
}): string {
  const lines = [
    `Hello ${salonConfig.brand.name},`,
    `I would like to make an appointment enquiry:`,
    ``,
    `Name: ${params.fullName}`,
    `Phone: ${params.phone}`,
    `Email: ${params.email}`,
    `Preferred Service: ${params.service}`,
    `Preferred Date: ${params.date}`,
    `Preferred Time: ${params.time}`,
    ...(params.message?.trim() ? [`Message: ${params.message.trim()}`] : []),
    ``,
    `(Sent via website appointment enquiry form — awaiting availability confirmation.)`,
  ];

  const encodedText = encodeURIComponent(lines.join('\n'));
  const cleanNumber = salonConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}
