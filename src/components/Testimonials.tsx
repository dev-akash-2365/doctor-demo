import React from 'react';
import { Star, Quote, ThumbsUp, Calendar } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  age: number;
  location: string;
  condition: string;
  rating: number;
  review: string;
  image: string;
  date: string;
  doctor: string;
  treatment: string;
  outcome: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Williams',
      age: 42,
      location: 'San Francisco, CA',
      condition: 'Cardiac Surgery Recovery',
      rating: 5,
      review: 'Dr. Martinez and her team saved my life. The cardiac surgery was performed flawlessly, and the recovery process was smooth thanks to their exceptional care. I feel healthier than I have in years and can\'t thank them enough.',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      date: 'March 2024',
      doctor: 'Dr. Alexandra Martinez',
      treatment: 'Cardiac bypass surgery and rehabilitation',
      outcome: 'Full recovery, returned to normal activities'
    },
    {
      id: 2,
      name: 'Michael Chen',
      age: 35,
      location: 'Los Angeles, CA',
      condition: 'Spinal Surgery',
      rating: 5,
      review: 'After years of chronic back pain, Dr. Foster performed a minimally invasive spinal surgery that changed my life. The precision and care throughout the entire process was remarkable. I\'m now pain-free and back to playing sports.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      date: 'February 2024',
      doctor: 'Dr. Benjamin Foster',
      treatment: 'Minimally invasive spine surgery',
      outcome: 'Complete pain relief, full mobility restored'
    },
    {
      id: 3,
      name: 'Lisa Rodriguez',
      age: 29,
      location: 'San Diego, CA',
      condition: 'Pediatric Care for Daughter',
      rating: 5,
      review: 'Dr. Patel has been caring for my daughter since birth. Her gentle approach and expertise in pediatric medicine gives me complete confidence. My daughter actually looks forward to her appointments, which says everything about Dr. Patel\'s wonderful bedside manner.',
      image: 'https://images.pexels.com/photos/3776146/pexels-photo-3776146.jpeg',
      date: 'January 2024',
      doctor: 'Dr. Priya Patel',
      treatment: 'Ongoing pediatric care and development monitoring',
      outcome: 'Healthy development, excellent preventive care'
    },
    {
      id: 4,
      name: 'James Patterson',
      age: 48,
      location: 'Oakland, CA',
      condition: 'Knee Replacement',
      rating: 5,
      review: 'Dr. Thompson performed my total knee replacement with incredible skill. The surgery was successful, and the rehabilitation program was comprehensive. I\'m now hiking again and living an active lifestyle I thought was behind me.',
      image: 'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg',
      date: 'December 2023',
      doctor: 'Dr. Marcus Thompson',
      treatment: 'Total knee replacement and physical therapy',
      outcome: 'Full mobility restored, returned to active lifestyle'
    },
    {
      id: 5,
      name: 'Emily Johnson',
      age: 38,
      location: 'San Jose, CA',
      condition: 'Preventive Care',
      rating: 5,
      review: 'The comprehensive health screening program at MediCare Center detected early signs of diabetes that I had no idea about. The preventive care approach and ongoing support has helped me make lifestyle changes that have dramatically improved my health.',
      image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
      date: 'February 2024',
      doctor: 'Internal Medicine Team',
      treatment: 'Comprehensive health screening and diabetes management',
      outcome: 'Early detection, successful lifestyle intervention'
    },
    {
      id: 6,
      name: 'Robert Kim',
      age: 55,
      location: 'Berkeley, CA',
      condition: 'Emergency Care',
      rating: 5,
      review: 'When I had a heart attack, the emergency team at MediCare Center responded immediately. Their quick action and expert care during those critical hours saved my life. The follow-up cardiac care has been exceptional.',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      date: 'January 2024',
      doctor: 'Emergency & Cardiology Teams',
      treatment: 'Emergency cardiac intervention and ongoing care',
      outcome: 'Life saved, full cardiac recovery achieved'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Patient Success Stories
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Read real experiences from our patients who have received exceptional care 
            and achieved remarkable health outcomes at MediCare Center.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-emerald-200 relative overflow-hidden group"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
              
              {/* Quote Icon */}
              <div className="relative z-10 mb-6">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Quote className="h-6 w-6 text-emerald-600" />
                </div>
              </div>

              {/* Rating */}
              <div className="relative z-10 flex items-center mb-4">
                {renderStars(testimonial.rating)}
                <span className="ml-2 text-sm font-semibold text-gray-700">
                  {testimonial.rating}.0
                </span>
              </div>

              {/* Review */}
              <blockquote className="relative z-10 text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.review}"
              </blockquote>

              {/* Patient Info */}
              <div className="relative z-10 flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name} - satisfied patient sharing positive healthcare experience`}
                  className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-emerald-200"
                />
                <div>
                  <h3 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Age {testimonial.age} • {testimonial.location}
                  </p>
                  <p className="text-emerald-600 text-sm font-medium">
                    {testimonial.condition}
                  </p>
                </div>
              </div>

              {/* Treatment Details */}
              <div className="relative z-10 bg-gray-50 rounded-2xl p-4 mb-4">
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">Doctor: </span>
                    <span className="text-gray-600">{testimonial.doctor}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Treatment: </span>
                    <span className="text-gray-600">{testimonial.treatment}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Outcome: </span>
                    <span className="text-emerald-600 font-medium">{testimonial.outcome}</span>
                  </div>
                </div>
              </div>

              {/* Date */}
              <div className="relative z-10 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {testimonial.date}
                </div>
                <div className="flex items-center">
                  <ThumbsUp className="h-4 w-4 mr-1 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 bg-white rounded-3xl p-12 shadow-xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted by Thousands of Patients
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence is reflected in our patient satisfaction scores and outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
              <div className="text-sm text-gray-500">Based on 3,247 reviews</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">98%</div>
              <div className="text-gray-600">Would Recommend</div>
              <div className="text-sm text-gray-500">Patient satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">15K+</div>
              <div className="text-gray-600">Patients Served</div>
              <div className="text-sm text-gray-500">Since 1995</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-emerald-600">24/7</div>
              <div className="text-gray-600">Emergency Care</div>
              <div className="text-sm text-gray-500">Always available</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Health Journey?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied patients who have experienced exceptional care at MediCare Center. 
            Your health transformation starts with a single appointment.
          </p>
          <button className="bg-emerald-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl">
            Schedule Your Consultation Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;