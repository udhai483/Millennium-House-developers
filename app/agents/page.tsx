import Image from 'next/image';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

// ISR: Revalidate every 3600 seconds (1 hour)
export const revalidate = 3600;

/**
 * Our Agents Page
 * Displays all company agents with their contact information
 * Structure matches mhdplc.com/our-agents exactly
 */

export default function OurAgentsPage() {
  const agents = [
    {
      name: 'Nisansala Perera',
      position: 'Assistant Manager Sales Coordination',
      company: 'Millennium Housing Developers',
      office: '(+94) 117744844 ext. 800',
      mobile: '(+94) 74-2020176',
      email: 'nisansalap@mhdplc.com',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600',
    },
    {
      name: 'Ishara Aluthwala',
      position: 'Manager Customer & Employee Relations',
      company: 'Millennium Housing Developers',
      office: '(+94) 117744844 ext. 805',
      mobile: '(+94) 71-4677677',
      email: 'isharaj@mhdplc.com',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600',
    },
    {
      name: 'Shanika Harshani',
      position: 'Assistant Manager – Customer Relations',
      company: 'Millennium Housing Developers',
      office: '(+94) 117744844 ext. 804',
      mobile: '(+94) 74-2020244',
      email: 'shanikaa@mhdplc.com',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600',
    },
    {
      name: 'Chinthaka Gunawardene',
      position: 'Senior Executive Customer Relations',
      company: 'Millennium Housing Developers',
      office: '(+94) 117744844 ext. 805',
      mobile: '(+94) 74-2020242',
      email: 'chinthakag@mhdplc.com',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Our Agents</h1>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {agents.map((agent, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                {/* Agent Photo */}
                <div className="relative h-80">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Agent Info */}
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {agent.name}
                  </h2>
                  <p className="text-sm text-gray-600 mb-1">{agent.position}</p>
                  <p className="text-xs text-gray-500 mb-4">at {agent.company}</p>

                  {/* Contact Information */}
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-start gap-3 text-sm">
                      <FiPhone className="text-primary-600 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <p className="font-semibold text-gray-700">Office</p>
                        <a href={`tel:${agent.office.replace(/[^\d+]/g, '')}`} className="text-primary-600 hover:underline">
                          {agent.office}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm">
                      <FiPhone className="text-primary-600 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <p className="font-semibold text-gray-700">Mobile</p>
                        <a href={`tel:${agent.mobile.replace(/[^\d+]/g, '')}`} className="text-primary-600 hover:underline">
                          {agent.mobile}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm">
                      <FiMail className="text-primary-600 mt-1 flex-shrink-0" size={16} />
                      <div>
                        <p className="font-semibold text-gray-700">Email</p>
                        <a href={`mailto:${agent.email}`} className="text-primary-600 hover:underline break-all">
                          {agent.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* View Listings Button */}
                  <button className="w-full mt-6 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition-colors">
                    View Listings
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
