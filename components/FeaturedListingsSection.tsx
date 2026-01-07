import FeaturedPropertyCard from './FeaturedPropertyCard';

/**
 * Featured Listings Section Component
 * Displays a grid of featured properties
 * Matches mhdplc.com featured properties section
 * 
 * Layout:
 * - Section heading
 * - Responsive grid (1 col mobile, 2 cols tablet, 3 cols desktop)
 * - Property cards with all details
 */

// Mock property data matching mhdplc.com structure
const featuredProperties = [
  {
    id: 'camilia-01-river-view',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
    ],
    badges: ['FOR SALE', 'FEATURED', 'HOT OFFER'] as const,
    price: '34,000,000',
    title: 'Camilia 01 – River View – Katunayake',
    location: 'Jeyaraj Fernandopulle Memorial Bridge, Minuwangoda - Dagonna - Katana Rd, Miriswatte, Sri Lanka',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2500,
    category: 'HOUSING',
    postedTime: '3 years ago',
  },
  {
    id: 'camilia-02-river-view',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    ],
    badges: ['FOR SALE', 'FEATURED', 'HOT OFFER'] as const,
    price: '32,000,000',
    title: 'Camilia 02 – River View – Katunayake',
    location: 'Jeyaraj Fernandopulle Memorial Bridge, Minuwangoda - Dagonna - Katana Rd, Miriswatte, Sri Lanka',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    category: 'HOUSING',
    postedTime: '3 years ago',
  },
  {
    id: 'green-valley-estate',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
    ],
    badges: ['FOR SALE', 'FEATURED'] as const,
    price: '28,500,000',
    title: 'Green Valley Estate – Colombo 07',
    location: 'No 66/9B, Green Path, Colombo - 07, Sri Lanka',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    category: 'HOUSING',
    postedTime: '2 years ago',
  },
  {
    id: 'luxury-apartment-kandy',
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
    ],
    badges: ['FOR SALE', 'FEATURED'] as const,
    price: '22,000,000',
    title: 'Luxury Apartment – Kandy City',
    location: 'Peradeniya Road, Kandy, Sri Lanka',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    category: 'APARTMENTS',
    postedTime: '1 year ago',
  },
  {
    id: 'ocean-view-galle',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
    ],
    badges: ['FOR SALE', 'HOT OFFER'] as const,
    price: '45,000,000',
    title: 'Ocean View Villa – Galle',
    location: 'Galle Fort, Galle, Sri Lanka',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3500,
    category: 'HOUSING',
    postedTime: '6 months ago',
  },
  {
    id: 'prime-land-negombo',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ],
    badges: ['FOR SALE'] as const,
    price: '15,000,000',
    title: 'Prime Land – Negombo',
    location: 'Beach Road, Negombo, Sri Lanka',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 5000,
    category: 'LANDS',
    postedTime: '2 months ago',
  },
];

export default function FeaturedListingsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Featured Properties
        </h2>

        {/* Property Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <FeaturedPropertyCard
              key={property.id}
              id={property.id}
              images={property.images}
              badges={property.badges as unknown as ('FOR SALE' | 'FEATURED' | 'HOT OFFER')[]}
              price={property.price}
              title={property.title}
              location={property.location}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              sqft={property.sqft}
              category={property.category}
              postedTime={property.postedTime}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
