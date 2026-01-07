import Image from 'next/image';
import Link from 'next/link';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import FeaturedListingsSection from '@/components/FeaturedListingsSection';
import CityCard from '@/components/CityCard';
import AgentCard from '@/components/AgentCard';
import InquiryForm from '@/components/InquiryForm';
import TestimonialCard from '@/components/TestimonialCard';
import Section from '@/components/Section';
import Button from '@/components/Button';

// ISR: Revalidate every 60 seconds
export const revalidate = 60;

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920" alt="Home" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Welcome To<br /><span className="text-accent-400">Millennium Housing Developers</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            We are the concept leader when it comes to providing housing solutions for all.<br />Great accommodation transforms lives.
          </p>
          <div className="bg-white rounded-lg p-4 md:p-6 max-w-4xl mx-auto shadow-2xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-gray-700 text-sm font-medium mb-2 text-left">LOOKING FOR</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-700">
                  <option>Any</option><option>Housing</option><option>Apartments</option><option>Lands</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-gray-700 text-sm font-medium mb-2 text-left">LOCATION</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-700">
                  <option>All Cities</option><option>Colombo</option><option>Kandy</option><option>Galle</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full md:w-auto bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                  <FiSearch />Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <FeaturedListingsSection />

      {/* Explore Properties by City Section */}
      <Section
        title="Explore Properties by City"
        subtitle="Discover your dream home in Sri Lanka's most desirable locations"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CityCard
            name="Colombo"
            propertyCount={45}
            image="https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=800&q=80"
            slug="colombo"
          />
          <CityCard
            name="Kandy"
            propertyCount={28}
            image="https://images.unsplash.com/photo-1562785294-d1f7a9a9d0e7?w=800&q=80"
            slug="kandy"
          />
          <CityCard
            name="Galle"
            propertyCount={34}
            image="https://images.unsplash.com/photo-1582639590011-f5a8416d1101?w=800&q=80"
            slug="galle"
          />
          <CityCard
            name="Negombo"
            propertyCount={22}
            image="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
            slug="negombo"
          />
        </div>
      </Section>

      {/* Our Agents Section */}
      <Section
        title="Meet Our Expert Agents"
        subtitle="Professional team dedicated to helping you find your perfect home"
        className="bg-gray-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AgentCard
            name="Nisansala Perera"
            position="Assistant Manager Sales Coordination"
            image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
            id="nisansala-perera"
          />
          <AgentCard
            name="Ishara Aluthwala"
            position="Manager Customer & Employee Relations"
            image="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
            id="ishara-aluthwala"
          />
          <AgentCard
            name="Shanika Harshani"
            position="Assistant Manager – Customer Relations"
            image="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80"
            id="shanika-harshani"
          />
          <AgentCard
            name="Chinthaka Gunawardene"
            position="Senior Executive Customer Relations"
            image="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80"
            id="chinthaka-gunawardene"
          />
        </div>
        
        {/* View All Agents Button */}
        <div className="text-center">
          <Link href="/agents">
            <Button variant="primary" size="lg">
              View All Agents
            </Button>
          </Link>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section
        title="What Our Customers Say"
        subtitle="Don't just take our word for it - hear from our satisfied homeowners"
        className="bg-gray-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
            quote="Working with Millennium Housing Developers was an absolute pleasure. They helped us find our dream home in Colombo within our budget. The entire process was smooth and professional."
            name="Rohan Perera"
            role="Homeowner, Colombo"
            rating={5}
          />
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
            quote="Exceptional service from start to finish! The team was knowledgeable, patient, and truly cared about finding the perfect property for my family. Highly recommend!"
            name="Amaya Silva"
            role="Property Investor, Kandy"
            rating={5}
          />
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
            quote="I've worked with several real estate companies, but MHD stands out for their professionalism and attention to detail. They made buying our first home a memorable experience."
            name="Dinesh Fernando"
            role="First-time Buyer, Galle"
            rating={5}
          />
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80"
            quote="The quality of homes and customer service is outstanding. They guided us through every step and answered all our questions. We couldn't be happier with our new home!"
            name="Shalini Jayawardena"
            role="Homeowner, Negombo"
            rating={5}
          />
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
            quote="Professional, reliable, and trustworthy. MHD helped us sell our property quickly and at a great price. The team went above and beyond our expectations."
            name="Kasun Wijesinghe"
            role="Property Seller, Colombo"
            rating={5}
          />
          <TestimonialCard
            photo="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80"
            quote="As a real estate agent, I've partnered with MHD on multiple projects. Their commitment to quality and customer satisfaction is unmatched in the industry."
            name="Niranjala Bandara"
            role="Real Estate Agent"
            rating={5}
          />
        </div>
      </Section>

      {/* Inquiry / Lead Form Section */}
      <Section
        title="Ready to Find Your Dream Home?"
        subtitle="Submit an inquiry and our expert team will contact you within 24 hours"
      >
        <div className="max-w-4xl mx-auto">
          <InquiryForm />
        </div>
      </Section>
    </div>
  );
}
