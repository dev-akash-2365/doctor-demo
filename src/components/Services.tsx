import React from 'react';
import { 
  Heart, 
  Brain, 
  Bone, 
  Eye, 
  Baby, 
  Activity,
  Microscope,
  Pill,
  ArrowRight
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  specialties: string[];
  color: string;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: 'Cardiology',
      description: 'Comprehensive heart and cardiovascular care with advanced diagnostic capabilities and treatment options.',
      icon: <Heart className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/6129242/pexels-photo-6129242.jpeg',
      specialties: ['Heart Disease Prevention', 'Cardiac Catheterization', 'Arrhythmia Treatment'],
      color: 'from-red-500 to-pink-600'
    },
    {
      id: 2,
      title: 'Neurology',
      description: 'Expert neurological care for brain, spine, and nervous system disorders with cutting-edge treatments.',
      icon: <Brain className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg',
      specialties: ['Stroke Care', 'Epilepsy Management', 'Memory Disorders'],
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 3,
      title: 'Orthopedics',
      description: 'Advanced bone, joint, and muscle care including sports medicine and rehabilitation services.',
      icon: <Bone className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg',
      specialties: ['Joint Replacement', 'Sports Injuries', 'Spine Surgery'],
      color: 'from-orange-500 to-amber-600'
    },
    {
      id: 4,
      title: 'Ophthalmology',
      description: 'Complete eye care services from routine exams to advanced surgical procedures for vision health.',
      icon: <Eye className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/5752242/pexels-photo-5752242.jpeg',
      specialties: ['Cataract Surgery', 'Retinal Care', 'LASIK Procedures'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 5,
      title: 'Pediatrics',
      description: 'Specialized healthcare for children from birth through adolescence in a child-friendly environment.',
      icon: <Baby className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/8376291/pexels-photo-8376291.jpeg',
      specialties: ['Well-Child Care', 'Immunizations', 'Developmental Screening'],
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 6,
      title: 'Internal Medicine',
      description: 'Comprehensive adult healthcare focusing on prevention, diagnosis, and treatment of internal diseases.',
      icon: <Activity className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg',
      specialties: ['Chronic Disease Management', 'Preventive Care', 'Health Screenings'],
      color: 'from-teal-500 to-green-600'
    },
    {
      id: 7,
      title: 'Laboratory Services',
      description: 'State-of-the-art diagnostic testing with rapid results and comprehensive analysis capabilities.',
      icon: <Microscope className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
      specialties: ['Blood Work', 'Pathology', 'Genetic Testing'],
      color: 'from-violet-500 to-purple-600'
    },
    {
      id: 8,
      title: 'Pharmacy Services',
      description: 'On-site pharmacy with medication management, consultations, and specialty drug programs.',
      icon: <Pill className="h-8 w-8" />,
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg',
      specialties: ['Prescription Management', 'Drug Interactions', 'Medication Therapy'],
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section id="specialties" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Medical Specialties & Services
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our comprehensive range of medical specialties ensures you receive expert care 
            tailored to your specific health needs, all under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-emerald-200 hover:-translate-y-2"
            >
              {/* Service Image with Gradient Overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.title} - Professional medical specialists providing expert healthcare services`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80`}></div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl text-gray-700">
                  {service.icon}
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Specialties */}
                <div className="space-y-2 mb-6">
                  {service.specialties.map((specialty, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3"></div>
                      {specialty}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button className="group/btn w-full bg-gray-50 text-gray-700 py-3 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            Need a Specialty Not Listed?
          </h3>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto text-lg">
            We have partnerships with leading specialists across all medical fields. 
            Contact us for referrals and coordinated specialty care.
          </p>
          <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            Request Specialist Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;