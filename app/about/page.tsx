import Section from '@/components/Section';
import Card from '@/components/Card';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/metadata';
import { 
  FiAward, 
  FiUsers, 
  FiTarget, 
  FiHeart, 
  FiTrendingUp, 
  FiShield,
  FiHome,
  FiCheckCircle,
  FiStar,
  FiEye
} from 'react-icons/fi';

export const metadata: Metadata = generatePageMetadata(
  'About Us - Sri Lanka\'s Leading Property Developer',
  'Learn about Millennium Housing Developers PLC - 30+ years of excellence in building quality homes across Sri Lanka. Our mission, vision, values, and commitment to you.',
  '/about',
  ['about mhd', 'company history', 'property developer sri lanka', 'real estate company', 'housing vision mission']
);

// ISR: Revalidate every 3600 seconds (1 hour)
export const revalidate = 3600;

/**
 * About Page
 * Company introduction, vision, mission, values, and team
 */

export default function AboutPage() {
  const coreValues = [
    {
      icon: <FiHeart className="w-10 h-10" />,
      title: 'Customer First',
      description: 'Every decision we make puts our customers and their dreams at the center. Your satisfaction is our ultimate goal.',
    },
    {
      icon: <FiAward className="w-10 h-10" />,
      title: 'Excellence',
      description: 'We maintain the highest standards in design, construction, and service. Quality is never compromised.',
    },
    {
      icon: <FiShield className="w-10 h-10" />,
      title: 'Integrity',
      description: 'Transparency and honesty guide every aspect of our business. We build trust through ethical practices.',
    },
    {
      icon: <FiTrendingUp className="w-10 h-10" />,
      title: 'Innovation',
      description: 'We continuously evolve to bring you the latest in home building technology and sustainable design.',
    },
    {
      icon: <FiUsers className="w-10 h-10" />,
      title: 'Teamwork',
      description: 'Collaboration between our team and clients creates homes that truly reflect your vision and lifestyle.',
    },
    {
      icon: <FiCheckCircle className="w-10 h-10" />,
      title: 'Reliability',
      description: 'We deliver on our promises, meeting deadlines and budgets while exceeding expectations.',
    },
  ];

  const achievements = [
    { number: '30+', label: 'Years of Excellence' },
    { number: '2,500+', label: 'Happy Homeowners' },
    { number: '50+', label: 'Award-Winning Designs' },
    { number: '98%', label: 'Customer Satisfaction' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="absolute inset-0 overflow-hidden">
          <Image 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80" 
            alt="About Us" 
            fill
            priority
            className="object-cover opacity-20"
          />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Millennium Housing Developers</h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              Building dreams, creating homes, and transforming lives for over three decades. 
              We are Sri Lanka's trusted partner in property development and home building.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction Section */}
      <Section
        title="Who We Are"
        subtitle="The concept leader in providing housing solutions for all"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Transforming Lives Through Quality Homes
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Millennium Housing Developers PLC (MHD) has been at the forefront of Sri Lanka's 
                real estate industry since our establishment. We specialize in creating exceptional 
                residential properties that combine innovative design, superior craftsmanship, and 
                sustainable building practices.
              </p>
              <p>
                Our commitment goes beyond just constructing buildings – we create communities where 
                families thrive, children grow, and memories are made. Every project reflects our 
                dedication to quality, affordability, and customer satisfaction.
              </p>
              <p>
                From luxurious estates in Colombo to serene properties in Kandy and coastal homes in 
                Galle, we have successfully delivered thousands of homes to satisfied families across 
                Sri Lanka. Our diverse portfolio caters to various lifestyles and budgets, ensuring 
                everyone can find their perfect home.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">Premium Quality</p>
                  <p className="text-sm text-gray-600">Superior materials & craftsmanship</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">Timely Delivery</p>
                  <p className="text-sm text-gray-600">Projects completed on schedule</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">Transparent Pricing</p>
                  <p className="text-sm text-gray-600">No hidden costs or surprises</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">After-Sales Support</p>
                  <p className="text-sm text-gray-600">Continued service & assistance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Modern Home"
                fill
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwABmQAAAAAAA//9k="
                className="object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent-400 rounded-2xl -z-10" />
          </div>
        </div>
      </Section>

      {/* Vision & Mission Section */}
      <Section
        title="Vision & Mission"
        subtitle="Guided by purpose, driven by passion"
        className="bg-gray-50"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-primary-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <FiEye className="text-primary-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              To be Sri Lanka's most trusted and innovative property development company, 
              setting industry standards for quality, sustainability, and customer satisfaction. 
              We envision a future where every Sri Lankan family has access to their dream home.
            </p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600 italic">
                "Building not just homes, but the foundation for Sri Lanka's prosperous future."
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-accent-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <FiTarget className="text-accent-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our mission is to deliver exceptional residential properties that enhance the quality 
              of life for our customers through:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-700">Innovative architectural designs that blend aesthetics with functionality</span>
              </li>
              <li className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-700">Sustainable building practices that respect our environment</span>
              </li>
              <li className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-700">Transparent operations and ethical business conduct</span>
              </li>
              <li className="flex items-start gap-3">
                <FiCheckCircle className="text-accent-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-700">Exceptional customer service at every stage</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Core Values Section */}
      <Section
        title="Our Core Values"
        subtitle="The principles that guide everything we do"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="bg-gradient-to-br from-primary-100 to-accent-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 text-primary-600 group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Achievements Section */}
      <Section
        className="bg-gradient-to-r from-primary-600 to-primary-700 text-white"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Achievements</h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Numbers that reflect our commitment to excellence
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold text-accent-400 mb-2">
                {achievement.number}
              </div>
              <div className="text-lg text-primary-100">{achievement.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section
        title="Why Choose MHD?"
        subtitle="What sets us apart from the rest"
        className="bg-gray-50"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
              alt="Quality Construction"
              fill
              loading="lazy"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwABmQAAAAAAA//9k="
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiStar className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Proven Track Record</h3>
                <p className="text-gray-600">
                  Over 30 years of delivering quality homes and satisfied customers across Sri Lanka.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiHome className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Diverse Portfolio</h3>
                <p className="text-gray-600">
                  From luxury estates to affordable housing, we cater to all segments and preferences.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiUsers className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Team</h3>
                <p className="text-gray-600">
                  Experienced professionals dedicated to making your home ownership journey smooth and enjoyable.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <FiShield className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Assurance</h3>
                <p className="text-gray-600">
                  Rigorous quality checks and premium materials ensure your home stands the test of time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Call to Action */}
      <Section className="bg-primary-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Let's build your dream home together. Get in touch with our team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/plans"
              prefetch={true}
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Explore Home Plans
            </Link>
            <Link
              href="/contact"
              prefetch={true}
              className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
