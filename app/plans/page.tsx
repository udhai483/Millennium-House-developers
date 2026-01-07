'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import Section from '@/components/Section';
import PropertyCard from '@/components/PropertyCard';
import { FiFilter, FiX } from 'react-icons/fi';

// Note: Metadata moved to parent layout for client components

/**
 * Home Plans Page
 * Filterable property grid with search and category filters
 * Inspired by Schumacher Homes plans browsing experience
 */

export default function PlansPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBedrooms, setSelectedBedrooms] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // All Properties Data
  const allProperties = [
    {
      id: 'windsor-ii',
      title: 'Windsor II',
      category: 'Modern Farmhouse',
      bedrooms: 4,
      bathrooms: 3.5,
      sqft: 4346,
      price: 34000000,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      featured: true,
    },
    {
      id: 'camilia-elite',
      title: 'Camilia Elite',
      category: 'Contemporary',
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2800,
      price: 32000000,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      featured: true,
    },
    {
      id: 'riverside-manor',
      title: 'Riverside Manor',
      category: 'Traditional',
      bedrooms: 5,
      bathrooms: 4,
      sqft: 5200,
      price: 45000000,
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      featured: false,
    },
    {
      id: 'vista-heights',
      title: 'Vista Heights',
      category: 'Modern Farmhouse',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3800,
      price: 38000000,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      featured: true,
    },
    {
      id: 'elegance-estate',
      title: 'Elegance Estate',
      category: 'Luxury',
      bedrooms: 6,
      bathrooms: 5.5,
      sqft: 6500,
      price: 65000000,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
      featured: true,
    },
    {
      id: 'harmony-house',
      title: 'Harmony House',
      category: 'Contemporary',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2400,
      price: 28000000,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      featured: false,
    },
    {
      id: 'colonial-classic',
      title: 'Colonial Classic',
      category: 'Traditional',
      bedrooms: 5,
      bathrooms: 4.5,
      sqft: 4800,
      price: 42000000,
      image: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80',
      featured: false,
    },
    {
      id: 'modern-retreat',
      title: 'Modern Retreat',
      category: 'Contemporary',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3200,
      price: 35000000,
      image: 'https://images.unsplash.com/photo-1601760562234-9814eea6663a?w=800&q=80',
      featured: false,
    },
    {
      id: 'lakeside-villa',
      title: 'Lakeside Villa',
      category: 'Luxury',
      bedrooms: 5,
      bathrooms: 4.5,
      sqft: 5800,
      price: 58000000,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      featured: true,
    },
  ];

  // Filter Properties
  const filteredProperties = allProperties.filter((property) => {
    const categoryMatch =
      selectedCategory === 'all' || property.category === selectedCategory;
    const bedroomsMatch =
      selectedBedrooms === 'all' ||
      property.bedrooms === parseInt(selectedBedrooms);
    const priceMatch =
      selectedPriceRange === 'all' ||
      (selectedPriceRange === '0-30' && property.price < 30000000) ||
      (selectedPriceRange === '30-40' &&
        property.price >= 30000000 &&
        property.price < 40000000) ||
      (selectedPriceRange === '40-50' &&
        property.price >= 40000000 &&
        property.price < 50000000) ||
      (selectedPriceRange === '50+' && property.price >= 50000000);

    return categoryMatch && bedroomsMatch && priceMatch;
  });

  const categories = [
    'all',
    'Modern Farmhouse',
    'Contemporary',
    'Traditional',
    'Luxury',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Browse Home Plans
          </h1>
          <p className="text-xl md:text-2xl text-gray-100">
            Discover your perfect home from our collection of expertly designed plans
          </p>
        </div>
      </div>

      <Section background="white" padding="lg">
        <div className="container-custom">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <FiFilter />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <div
              className={`lg:col-span-1 ${
                showFilters ? 'block' : 'hidden'
              } lg:block`}
            >
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Filters</h3>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedBedrooms('all');
                      setSelectedPriceRange('all');
                    }}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Clear All
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    Home Style
                  </label>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category === 'all' ? 'All Styles' : category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bedrooms Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    Bedrooms
                  </label>
                  <select
                    value={selectedBedrooms}
                    onChange={(e) => setSelectedBedrooms(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  >
                    <option value="all">Any</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4 Bedrooms</option>
                    <option value="5">5 Bedrooms</option>
                    <option value="6">6+ Bedrooms</option>
                  </select>
                </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    Price Range
                  </label>
                  <select
                    value={selectedPriceRange}
                    onChange={(e) => setSelectedPriceRange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  >
                    <option value="all">Any Price</option>
                    <option value="0-30">Under Rs 30M</option>
                    <option value="30-40">Rs 30M - 40M</option>
                    <option value="40-50">Rs 40M - 50M</option>
                    <option value="50+">Rs 50M+</option>
                  </select>
                </div>

                {/* Results Count */}
                <div className="pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-primary-600">
                      {filteredProperties.length}
                    </span>{' '}
                    of {allProperties.length} plans
                  </p>
                </div>
              </div>
            </div>

            {/* Properties Grid */}
            <div className="lg:col-span-3 mt-6 lg:mt-0">
              {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} {...property} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <FiX className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    No Plans Found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your filters to see more results
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedBedrooms('all');
                      setSelectedPriceRange('all');
                    }}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" padding="md">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Don't See What You're Looking For?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            We can customize any plan or create a completely new design just for you
          </p>
          <button className="btn-secondary">
            Contact Our Design Team
          </button>
        </div>
      </Section>
    </div>
  );
}
