'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

/**
 * Featured Property Card Component
 * Matches mhdplc.com property card structure exactly
 * 
 * Structure:
 * 1. Image slider with navigation arrows
 * 2. Overlay badges (For Sale, Featured, Hot)
 * 3. Price section
 * 4. Property title (clickable)
 * 5. Location
 * 6. Meta details (beds, baths, sqft)
 * 7. Property category badge
 */

interface PropertyCardProps {
  id: string;
  images: string[];
  badges: ('FOR SALE' | 'FEATURED' | 'HOT OFFER')[];
  price: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  category: string;
  postedTime?: string;
}

export default function FeaturedPropertyCard({
  id,
  images,
  badges,
  price,
  title,
  location,
  bedrooms,
  bathrooms,
  sqft,
  category,
  postedTime = '3 years ago',
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* 1️⃣ IMAGE AREA with Slider */}
      <div className="relative h-64 group">
        {/* Property Image */}
        <Image
          src={images[currentImageIndex]}
          alt={title}
          fill
          className="object-cover"
        />

        {/* Image Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <FiChevronRight size={20} />
            </button>
          </>
        )}

        {/* 2️⃣ OVERLAY BADGES (Top-Left Corner) */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {badges.map((badge, index) => (
            <span
              key={index}
              className={`px-3 py-1 rounded text-xs font-bold uppercase text-white shadow-lg ${
                badge === 'FOR SALE'
                  ? 'bg-green-600'
                  : badge === 'FEATURED'
                  ? 'bg-blue-600'
                  : 'bg-red-600'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Image Dots Indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex
                    ? 'bg-white w-4'
                    : 'bg-white/60 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CARD BODY */}
      <div className="p-6">
        {/* 3️⃣ PRICE SECTION */}
        <div className="mb-3">
          <p className="text-3xl font-bold text-primary-600">
            Rs {price}/-
          </p>
          <p className="text-sm text-gray-500">({parseInt(price.replace(/,/g, '')) / 1000000} million)</p>
        </div>

        {/* 4️⃣ PROPERTY TITLE (Clickable) */}
        <Link href={`/property/${id}`}>
          <h3 className="text-xl font-bold text-gray-900 hover:text-primary-600 transition-colors mb-3 line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* LOCATION */}
        <p className="text-gray-600 text-sm mb-4 flex items-start gap-2">
          <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-2">{location}</span>
        </p>

        {/* 5️⃣ PROPERTY META DETAILS (Beds, Baths, Area) */}
        <div className="flex items-center gap-6 py-4 border-t border-b border-gray-200 text-gray-700">
          {/* Bedrooms */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-sm font-medium">{bedrooms}</span>
          </div>

          {/* Bathrooms */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span className="text-sm font-medium">{bathrooms}</span>
          </div>

          {/* Square Footage */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span className="text-sm font-medium">{sqft.toLocaleString()}Sq Ft</span>
          </div>
        </div>

        {/* 6️⃣ FOOTER META (Category & Posted Time) */}
        <div className="mt-4 flex items-center justify-between">
          <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded text-xs font-semibold uppercase">
            {category}
          </span>
          <span className="text-xs text-gray-500">{postedTime}</span>
        </div>
      </div>
    </div>
  );
}
