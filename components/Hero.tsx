'use client';

import Image from 'next/image';
import Button from './Button';
import { FiPlay } from 'react-icons/fi';

/**
 * Hero Section Component
 * Full-width hero with background image, overlay text, and CTAs
 * Inspired by Schumacher Homes premium hero design
 */

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  showVideo?: boolean;
}

const Hero = ({
  title,
  subtitle,
  backgroundImage,
  primaryCTA = { text: 'View Home Plans', href: '/plans' },
  secondaryCTA = { text: 'Build on Your Land', href: '/build' },
  showVideo = false,
}: HeroProps) => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Premium Custom Homes"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-white">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 font-light leading-relaxed text-gray-100">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button href={primaryCTA.href} size="lg" variant="primary">
              {primaryCTA.text}
            </Button>

            <Button href={secondaryCTA.href} size="lg" variant="outline">
              {secondaryCTA.text}
            </Button>

            {showVideo && (
              <button className="flex items-center gap-2 text-white hover:text-accent-500 transition-colors">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                  <FiPlay className="text-white ml-1" />
                </div>
                <span className="font-semibold">Watch Video</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
