import React from 'react';
import { GraduationCap, Calendar, Star, MapPin, Languages } from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  title: string;
  specialty: string;
  education: string[];
  experience: string;
  image: string;
  bio: string;
  languages: string[];
  rating: number;
  reviews: number;
  availability: string;
  specializations: string[];
}

const Doctors: React.FC = () => {
  const doctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Alexandra Martinez',
      title: 'Chief of Cardiology',
      specialty: 'Interventional Cardiology',
      education: ['MD, Harvard Medical School', 'Cardiology Fellowship, Mayo Clinic', 'Board Certified Cardiologist'],
      experience: '20+ years',
      image: 'https://images.pexels.com/photos/5452291/pexels-photo-5452291.jpeg',
      bio: 'Dr. Martinez is a renowned interventional cardiologist specializing in minimally invasive cardiac procedures and preventive heart care.',
      languages: ['English', 'Spanish', 'Portuguese'],
      rating: 4.9,
      reviews: 342,
      availability: 'Mon-Thu, 8AM-5PM',
      specializations: ['Cardiac Catheterization', 'Angioplasty', 'Heart Disease Prevention']
    },
    {
      id: 2,
      name: 'Dr. Benjamin Foster',
      title: 'Director of Neurology',
      specialty: 'Neurological Surgery',
      education: ['MD, Johns Hopkins', 'Neurosurgery Residency, Cleveland Clinic', 'Fellowship in Spine Surgery'],
      experience: '16+ years',
      image: 'https://images.pexels.com/photos/6129245/pexels-photo-6129245.jpeg',
      bio: 'Dr. Foster leads our neurology department with expertise in complex brain and spine surgeries, focusing on patient-centered care.',
      languages: ['English', 'French'],
      rating: 4.8,
      reviews: 287,
      availability: 'Tue-Fri, 7AM-4PM',
      specializations: ['Brain Surgery', 'Spine Surgery', 'Stroke Treatment']
    },
    {
      id: 3,
      name: 'Dr. Priya Patel',
      title: 'Pediatric Specialist',
      specialty: 'Pediatric Medicine',
      education: ['MD, Stanford Medical School', 'Pediatric Residency, UCSF', 'Board Certified Pediatrician'],
      experience: '14+ years',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg',
      bio: 'Dr. Patel provides comprehensive pediatric care with a gentle approach, specializing in child development and family wellness.',
      languages: ['English', 'Hindi', 'Gujarati'],
      rating: 4.9,
      reviews: 456,
      availability: 'Mon-Wed, Fri 9AM-6PM',
      specializations: ['Child Development', 'Immunizations', 'Adolescent Medicine']
    },
    {
      id: 4,
      name: 'Dr. Marcus Thompson',
      title: 'Orthopedic Surgeon',
      specialty: 'Sports Medicine & Joint Replacement',
      education: ['MD, UCLA Medical School', 'Orthopedic Surgery Residency, Hospital for Special Surgery', 'Sports Medicine Fellowship'],
      experience: '18+ years',
      image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
      bio: 'Dr. Thompson specializes in sports injuries and joint replacement surgery, helping patients return to active lifestyles.',
      languages: ['English'],
      rating: 4.8,
      reviews: 298,
      availability: 'Mon-Thu, 6AM-3PM',
      specializations: ['Joint Replacement', 'Sports Injuries', 'Arthroscopic Surgery']
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Medical Experts
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our distinguished team of board-certified physicians brings decades of experience 
            and specialized expertise to provide you with exceptional medical care.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-emerald-200"
            >
              <div className="lg:flex">
                {/* Doctor Image */}
                <div className="lg:w-2/5">
                  <div className="h-80 lg:h-full relative overflow-hidden">
                    <img
                      src={doctor.image}
      alt={`${doctor.name} - ${doctor.specialty} specialist providing expert medical care at MediCare Center`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent lg:bg-gradient-to-r"></div>
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-2 flex items-center space-x-1">
                      <div className="flex items-center">
                        {renderStars(doctor.rating)}
                      </div>
                      <span className="text-sm font-semibold text-gray-700 ml-1">
                        {doctor.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="lg:w-3/5 p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {doctor.name}
                    </h3>
                    <p className="text-emerald-600 font-semibold text-lg mb-1">
                      {doctor.title}
                    </p>
                    <p className="text-gray-600 font-medium">
                      {doctor.specialty}
                    </p>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {doctor.bio}
                  </p>

                  {/* Education */}
                  <div className="mb-6">
                    <h4 className="flex items-center font-semibold text-gray-900 mb-3">
                      <GraduationCap className="h-5 w-5 mr-2 text-emerald-600" />
                      Education & Certifications
                    </h4>
                    <ul className="space-y-2">
                      {doctor.education.map((edu, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 mt-2"></div>
                          {edu}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specializations */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Specializations</h4>
                    <div className="flex flex-wrap gap-2">
                      {doctor.specializations.map((spec, index) => (
                        <span
                          key={index}
                          className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-emerald-600" />
                      <span>{doctor.experience} Experience</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
                      <span>{doctor.availability}</span>
                    </div>
                    <div className="flex items-center text-gray-600 sm:col-span-2">
                      <Languages className="h-4 w-4 mr-2 text-emerald-600" />
                      <span>Languages: {doctor.languages.join(', ')}</span>
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {renderStars(doctor.rating)}
                      </div>
                      <span className="text-sm text-gray-600">
                        {doctor.rating} ({doctor.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
                    Book with {doctor.name.split(' ')[1]}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-20 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Our Medical Team Excellence</h3>
            <p className="text-emerald-100 max-w-2xl mx-auto">
              Committed to providing world-class healthcare with compassion and expertise
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-emerald-100">Board-Certified Doctors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-emerald-100">Years Combined Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9</div>
              <div className="text-emerald-100">Average Patient Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-emerald-100">Medical Specialties</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Doctors;