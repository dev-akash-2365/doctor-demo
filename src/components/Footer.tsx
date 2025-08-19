import React from 'react';
import { 
  Heart, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  Mail,
  Phone,
  MapPin,
  Clock,
  Shield,
  Award,
  Users,
  ArrowRight
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Medical Specialties', href: '#specialties' },
    { name: 'Our Team', href: '#team' },
    { name: 'Patient Reviews', href: '#reviews' },
    { name: 'Contact Us', href: '#contact' }
  ];

  const services = [
    'Cardiology Services',
    'Neurology Care',
    'Orthopedic Surgery',
    'Pediatric Medicine',
    'Emergency Care',
    'Preventive Health',
    'Laboratory Testing',
    'Pharmacy Services'
  ];

  const patientResources = [
    'Patient Portal',
    'Insurance Information',
    'Billing & Payment',
    'Medical Records',
    'Prescription Refills',
    'Telemedicine',
    'Health Education',
    'Support Groups'
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', name: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', name: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#', name: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', name: 'Twitter', color: 'hover:bg-blue-400' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl">
                <Heart className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">MediCare Center</h3>
                <p className="text-emerald-300 text-sm font-medium">Excellence in Healthcare</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Providing exceptional healthcare services with advanced medical technology, 
              compassionate care, and a commitment to your health and wellness since 1995.
            </p>
            
            {/* Certifications */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Award className="h-4 w-4 text-emerald-400" />
                <span>Joint Commission Accredited</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Users className="h-4 w-4 text-emerald-400" />
                <span>Board Certified Physicians</span>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`bg-gray-800 p-3 rounded-xl hover:scale-110 transition-all duration-300 ${social.color}`}
                  aria-label={`Follow us on ${social.name}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-emerald-300">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-emerald-300">Medical Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#specialties"
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 group-hover:bg-emerald-400"></div>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-emerald-300">Patient Resources</h4>
            <ul className="space-y-3">
              {patientResources.map((resource) => (
                <li key={resource}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <div className="w-2 h-2 bg-teal-500 rounded-full mr-3 group-hover:bg-teal-400"></div>
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Bar */}
      <div className="border-t border-gray-700 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-white font-medium">456 Medical Plaza Drive</p>
                <p className="text-gray-400 text-sm">Healthcare District, CA 94102</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-emerald-400" />
              <div>
                <a href="tel:+15551990123" className="text-white font-medium hover:text-emerald-300">
                  (555) 199-0123
                </a>
                <p className="text-gray-400 text-sm">Main Line</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-emerald-400" />
              <div>
                <a href="mailto:info@medicarecentr.com" className="text-white font-medium hover:text-emerald-300">
                  info@medicarecentr.com
                </a>
                <p className="text-gray-400 text-sm">General Inquiries</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-white font-medium">Mon-Fri: 7AM-7PM</p>
                <p className="text-gray-400 text-sm">Weekend Hours Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-gray-700 bg-gradient-to-r from-emerald-800/30 to-teal-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-xl font-bold mb-2 text-emerald-300">Stay Informed About Your Health</h4>
              <p className="text-gray-300">Subscribe to receive health tips, medical updates, and clinic news.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 min-w-[250px]"
              />
              <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shadow-lg">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} MediCare Center. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Licensed Healthcare Provider | State License #MC-2024-456 | NPI: 1234567890
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">HIPAA Notice</a>
              <a href="#" className="hover:text-white transition-colors">Patient Rights</a>
              <div className="flex items-center space-x-1">
                <span>Caring for your health with</span>
                <Heart className="h-4 w-4 text-red-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <p className="text-center text-white text-sm font-semibold">
            🚨 Medical Emergency? Call 911 immediately or visit your nearest emergency room
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;