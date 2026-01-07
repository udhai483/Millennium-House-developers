import Image from 'next/image';
import { FiStar } from 'react-icons/fi';

interface TestimonialCardProps {
  photo: string;
  quote: string;
  name: string;
  role: string;
  rating?: number;
}

/**
 * TestimonialCard Component
 * Displays customer testimonial with photo, quote, name, and rating
 */
export default function TestimonialCard({ 
  photo, 
  quote, 
  name, 
  role, 
  rating = 5 
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full flex flex-col group hover:-translate-y-1">
      {/* Quote Icon */}
      <div className="mb-6">
        <svg
          className="w-12 h-12 text-primary-200 group-hover:text-primary-300 transition-colors"
          fill="currentColor"
          viewBox="0 0 32 32"
        >
          <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
        </svg>
      </div>

      {/* Quote Text */}
      <blockquote className="flex-1 mb-6">
        <p className="text-gray-700 leading-relaxed text-lg italic">
          "{quote}"
        </p>
      </blockquote>

      {/* Rating Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, index) => (
          <FiStar
            key={index}
            className={`w-5 h-5 ${
              index < rating
                ? 'fill-accent-400 text-accent-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Customer Info */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
        {/* Photo */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-primary-100 flex-shrink-0">
          <Image
            src={photo}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        {/* Name and Role */}
        <div>
          <h4 className="font-bold text-gray-900 text-lg">{name}</h4>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
    </div>
  );
}
