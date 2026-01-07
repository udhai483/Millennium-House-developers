import Image from 'next/image';
import Link from 'next/link';
import { FiUser, FiArrowRight } from 'react-icons/fi';

interface AgentCardProps {
  name: string;
  position: string;
  image: string;
  id?: string;
}

/**
 * AgentCard Component
 * Displays an agent with photo, name, position, and profile link
 */
export default function AgentCard({ name, position, image, id }: AgentCardProps) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Agent Photo */}
      <div className="relative h-80 overflow-hidden bg-gray-200">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Agent Info */}
      <div className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="bg-primary-100 text-primary-600 p-2 rounded-lg">
            <FiUser size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
              {name}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{position}</p>
          </div>
        </div>

        {/* View Profile Button */}
        <Link
          href={id ? `/agents/${id}` : '/agents'}
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold text-sm group/btn transition-colors"
        >
          View Profile
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={16} />
        </Link>
      </div>

      {/* Accent Border */}
      <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
