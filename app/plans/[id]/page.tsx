'use client';

import { useState } from 'react';
import Image from 'next/image';
import Section from '@/components/Section';
import Button from '@/components/Button';
import Card from '@/components/Card';
import {
  FiHome as FiBed,
  FiMaximize2,
  FiDroplet,
  FiHome,
  FiMapPin,
  FiDownload,
  FiShare2,
  FiHeart,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import Link from 'next/link';

/**
 * Plan Detail Page
 * Individual property details with image gallery, floor plans, and specifications
 */

export default function PlanDetailPage({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFloorPlan, setShowFloorPlan] = useState(false);

  // Mock Property Data (in production, fetch based on params.id)
  const property = {
    id: 'windsor-ii',
    title: 'Windsor II',
    category: 'Modern Farmhouse',
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 4346,
    price: 34000000,
    description:
      'The Windsor II is a stunning modern farmhouse design that perfectly balances contemporary style with timeless charm. Featuring an open-concept living area, gourmet kitchen, and luxurious master suite, this home is designed for both entertaining and everyday living.',
    features: [
      'Open concept living area',
      'Gourmet kitchen with island',
      'Spacious master suite with walk-in closet',
      'Covered outdoor living space',
      'Home office/study',
      'Mudroom with built-in storage',
      'Luxury master bath with dual vanities',
      'Energy-efficient construction',
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80',
    ],
    floorPlan:
      'https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=1200&q=80',
    specifications: {
      stories: 2,
      garage: '3-car garage',
      width: '68 ft',
      depth: '54 ft',
      foundation: 'Slab/Crawl space',
      roofPitch: '8:12',
    },
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/plans" className="hover:text-primary-600">
              Home Plans
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{property.title}</span>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <Section background="white" padding="none">
        <div className="relative h-[600px] bg-gray-900">
          <Image
            src={property.images[currentImageIndex]}
            alt={`${property.title} - Image ${currentImageIndex + 1}`}
            fill
            className="object-cover"
            priority
          />

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors z-10"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors z-10"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
            {currentImageIndex + 1} / {property.images.length}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors">
              <FiHeart className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors">
              <FiShare2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="bg-white border-t border-gray-200 py-4">
          <div className="container-custom">
            <div className="flex gap-4 overflow-x-auto pb-2">
              {property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden ${
                    currentImageIndex === index
                      ? 'ring-4 ring-primary-600'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Main Content */}
      <Section background="white" padding="lg">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <p className="text-sm text-accent-500 font-semibold mb-2 uppercase tracking-wide">
                  {property.category}
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {property.title}
                </h1>

                {/* Key Stats */}
                <div className="flex flex-wrap gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <FiBed className="text-primary-600 w-5 h-5" />
                    <span className="font-medium">{property.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiDroplet className="text-primary-600 w-5 h-5" />
                    <span className="font-medium">{property.bathrooms} Bathrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiMaximize2 className="text-primary-600 w-5 h-5" />
                    <span className="font-medium">{property.sqft.toLocaleString()} Sq Ft</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiHome className="text-primary-600 w-5 h-5" />
                    <span className="font-medium">{property.specifications.stories} Stories</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">About This Home</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-primary-600 rounded-full" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Specifications</h2>
                <Card>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {Object.entries(property.specifications).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-sm text-gray-500 mb-1 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </p>
                        <p className="font-semibold text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Floor Plan */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">Floor Plan</h2>
                  <button className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
                    <FiDownload />
                    Download PDF
                  </button>
                </div>
                <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={property.floorPlan}
                    alt="Floor Plan"
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Pricing & CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card shadow="xl">
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2">Starting from</p>
                    <p className="text-4xl font-bold text-primary-600">
                      Rs {(property.price / 1000000).toFixed(1)}M
                    </p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <Button href="/contact" variant="primary" fullWidth>
                      Request Information
                    </Button>
                    <Button href="/contact" variant="outline" fullWidth>
                      Schedule Tour
                    </Button>
                    <Button href="#" variant="ghost" fullWidth>
                      <FiDownload className="mr-2" />
                      Download Brochure
                    </Button>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="font-semibold mb-4">Need Help?</h3>
                    <div className="space-y-3 text-sm">
                      <a
                        href="tel:+94117744844"
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        <FiMapPin />
                        Call: +94 117 744 844
                      </a>
                      <p className="text-gray-600">Monday - Friday<br />8:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </Card>

                {/* Additional Info */}
                <Card className="mt-6 bg-primary-50 border-2 border-primary-200">
                  <h3 className="font-semibold mb-2 text-primary-900">
                    Customize This Plan
                  </h3>
                  <p className="text-sm text-primary-800">
                    This plan can be fully customized to match your specific needs and preferences.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Similar Homes */}
      <Section background="gray" padding="lg">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Add similar properties here */}
            <p className="text-gray-600 col-span-3 text-center">
              Similar properties would be displayed here
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
