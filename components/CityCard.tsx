import Link from 'next/link';
import Image from 'next/image';
import { FiMapPin, FiArrowRight } from 'react-icons/fi';

interface CityCardProps {
  name: string;
  propertyCount: number;
  image: string;
  slug: string;
}

/**
 * CityCard Component
 * Displays a city with property count and link to filtered properties
 */
export default function CityCard({ name, propertyCount, image, slug }: CityCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
      {/* City Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={`Properties in ${name}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* City Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <FiMapPin className="text-accent-400" size={20} />
            <h3 className="text-2xl font-bold">{name}</h3>
          </div>
          <p className="text-gray-200 mb-4">
            {propertyCount} {propertyCount === 1 ? 'Property' : 'Properties'} Available
          </p>
          
          {/* More Details Button */}
          <Link
            href={`/plans?city=${slug}`}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors group/btn"
          >
            More Details
            <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
      
      {/* Hover Effect Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-500 rounded-xl transition-colors pointer-events-none" />
    </div>
  );
}
