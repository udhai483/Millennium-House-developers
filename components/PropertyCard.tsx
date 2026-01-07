'use client';

import Image from 'next/image';
import Link from 'next/link';
import Card from '@/components/Card';

/**
 * Property Card Component
 * Displays property information with hover effects
 * Inspired by Schumacher Homes plan cards
 */

interface PropertyCardProps {
  id: string;
  title: string;
  category: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  price: number;
  image: string;
  featured?: boolean;
}

const PropertyCard = ({
  id,
  title,
  category,
  bedrooms,
  bathrooms,
  sqft,
  price,
  image,
  featured = false,
}: PropertyCardProps) => {
  return (
    <Card padding="none" className="group">
      {/* Image Container with Zoom Effect */}
      <div className="relative h-64 image-zoom-container">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 bg-accent-500 text-white px-4 py-2 rounded-full font-semibold text-sm z-10">
            Featured
          </div>
        )}

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            href={`/plans/${id}`}
            className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-accent-500 hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <p className="text-sm text-accent-500 font-semibold mb-2 uppercase tracking-wide">
          {category}
        </p>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
          <Link href={`/plans/${id}`}>{title}</Link>
        </h3>

        {/* Features */}
        <div className="flex items-center gap-6 mb-4 text-gray-600">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-sm font-medium">{bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span className="text-sm font-medium">{bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span className="text-sm font-medium">{sqft.toLocaleString()} Sq Ft</span>
          </div>
        </div>

        {/* Price */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Starting from</p>
          <p className="text-3xl font-bold text-primary-600">
            Rs {(price / 1000000).toFixed(1)}M
          </p>
        </div>
      </div>
    </Card>
  );
};

export default PropertyCard;
