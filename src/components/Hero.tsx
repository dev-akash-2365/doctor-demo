import React from 'react';
import { ArrowRight, CheckCircle, Users, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold">
                <Award className="h-4 w-4 mr-2" />
                Trusted Healthcare Since 1995
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Advanced Care,
                <span className="text-emerald-600"> Personal Touch</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Experience exceptional healthcare with our team of board-certified specialists. 
                We combine cutting-edge medical technology with compassionate, personalized care 
                for you and your loved ones.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-700 font-medium">Same-Day Appointments</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-700 font-medium">Insurance Accepted</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-700 font-medium">Telemedicine Available</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
                <span className="text-gray-700 font-medium">24/7 Support</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-emerald-600 hover:text-emerald-600 transition-colors duration-300">
                Learn About Our Services
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">15K+</div>
                <div className="text-sm text-gray-600">Patients Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">25+</div>
                <div className="text-sm text-gray-600">Specialists</div>
              </div>
            </div>
          </div>

          {/* Hero Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg"
                    alt="Professional female doctor in white coat consulting with patient in modern medical facility"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg"
                    alt="Modern medical equipment and technology in clean hospital environment"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg"
                    alt="Experienced male doctor reviewing patient charts in professional medical setting"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/8376291/pexels-photo-8376291.jpeg"
                    alt="Caring pediatrician examining young patient with stethoscope in friendly clinic environment"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Floating Achievement Card */}
            <div className="absolute -bottom-6 left-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">4.9/5</div>
                  <div className="text-sm text-gray-600">Patient Rating</div>
                  <div className="text-xs text-emerald-600 font-medium">Based on 2,847 reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;