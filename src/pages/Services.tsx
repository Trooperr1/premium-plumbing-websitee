/**
 * Services Page
 * Detailed services with expandable cards, pricing tiers, and emergency highlight
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface Service {
  id: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  pricing: string;
}

const Services = () => {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: 'emergency',
      icon: '🚨',
      title: 'Emergency Repairs',
      shortDesc: '24/7 emergency plumbing services with 30-minute response time.',
      fullDesc: 'When disaster strikes, we\'re here to help. Our emergency response team is available around the clock to handle burst pipes, major leaks, flooding, and other urgent plumbing emergencies. We arrive within 30 minutes with fully-equipped vehicles ready to solve your problem.',
      features: [
        '24/7 availability, 365 days a year',
        '30-minute response time',
        'Fully-equipped emergency vehicles',
        'Licensed emergency technicians',
        'Insurance claim assistance',
        'Immediate damage mitigation',
      ],
      pricing: 'Starting at $150',
    },
    {
      id: 'installation',
      icon: '🔧',
      title: 'Pipe Installation & Replacement',
      shortDesc: 'Professional pipe installation for new construction and replacements.',
      fullDesc: 'Whether you\'re building new or replacing old pipes, our expert team handles all types of pipe installation. We work with copper, PEX, CPVC, and PVC pipes, ensuring code compliance and long-lasting results.',
      features: [
        'All pipe material types',
        'Code-compliant installation',
        'Minimal disruption methods',
        'Pressure testing included',
        'Warranty on all work',
        'Free estimates',
      ],
      pricing: 'Request Quote',
    },
    {
      id: 'drain',
      icon: '🚿',
      title: 'Drain Cleaning & Clearing',
      shortDesc: 'Advanced drain cleaning technology for stubborn blockages.',
      fullDesc: 'Say goodbye to slow drains and clogs. Our state-of-the-art equipment including hydro-jetting and video inspection can clear any blockage and prevent future issues. We handle everything from simple sink clogs to main sewer line obstructions.',
      features: [
        'Hydro-jetting technology',
        'Video camera inspection',
        'Root removal service',
        'Preventive maintenance plans',
        'Eco-friendly methods',
        'Same-day service available',
      ],
      pricing: 'Starting at $120',
    },
    {
      id: 'leak',
      icon: '💧',
      title: 'Leak Detection & Repair',
      shortDesc: 'State-of-the-art leak detection equipment finds hidden leaks.',
      fullDesc: 'Hidden leaks can cause significant damage over time. Our advanced leak detection technology locates leaks behind walls, under floors, and underground without destructive methods. Once found, our experts repair leaks quickly and efficiently.',
      features: [
        'Electronic leak detection',
        'Thermal imaging cameras',
        'Non-destructive methods',
        'Slab leak specialists',
        'Water meter analysis',
        'Comprehensive reporting',
      ],
      pricing: 'Starting at $180',
    },
    {
      id: 'heater',
      icon: '🔥',
      title: 'Water Heater Services',
      shortDesc: 'Installation, repair, and maintenance of all water heater types.',
      fullDesc: 'From traditional tank heaters to modern tankless systems, we service all brands and models. Our technicians are certified to install, repair, and maintain both gas and electric water heaters, ensuring efficient operation and longevity.',
      features: [
        'Tank and tankless options',
        'Gas and electric expertise',
        'Energy efficiency upgrades',
        'Maintenance plans available',
        'Same-day installation',
        'Manufacturer warranties',
      ],
      pricing: 'Starting at $95/service',
    },
    {
      id: 'remodel',
      icon: '🏠',
      title: 'Bathroom & Kitchen Remodeling',
      shortDesc: 'Complete plumbing solutions for renovation projects.',
      fullDesc: 'Planning a remodel? Our team works with contractors and homeowners to deliver beautiful, functional plumbing installations. We handle fixture installation, pipe rerouting, and all plumbing aspects of your renovation project.',
      features: [
        'Design consultation included',
        'Fixture supply and installation',
        'Pipe rerouting and upgrades',
        'Code compliance guaranteed',
        'Project management support',
        'Premium fixture options',
      ],
      pricing: 'Request Quote',
    },
  ];

  const pricingTiers = [
    {
      name: 'Basic Service Call',
      price: '$95',
      description: 'Standard service visit',
      features: [
        'Professional diagnosis',
        'Detailed estimate',
        'Up to 30 minutes on-site',
        'Parts not included',
      ],
    },
    {
      name: 'Maintenance Plan',
      price: '$299',
      period: '/year',
      description: 'Annual maintenance package',
      features: [
        '2 scheduled visits per year',
        'Priority scheduling',
        '15% discount on repairs',
        'Free video inspection',
        'Emergency service included',
      ],
      popular: true,
    },
    {
      name: 'Commercial Service',
      price: 'Custom',
      description: 'Tailored commercial solutions',
      features: [
        'Dedicated account manager',
        'Flexible scheduling',
        'Volume pricing available',
        'Preventive maintenance',
        '24/7 emergency response',
      ],
    },
  ];

  return (
    <div className="services-page pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Professional Plumbing <span className="text-accent-400">Services</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Comprehensive plumbing solutions backed by expertise, quality workmanship,
              and a commitment to customer satisfaction.
            </p>
            <Link to="/booking" className="btn-secondary text-lg cursor-hover">
              Schedule Service
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Emergency Highlight Banner */}
      <section className="bg-gradient-to-r from-accent-600 to-accent-500 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold">24/7 Emergency Service Available</h3>
                <p className="text-white/90">We respond within 30 minutes to all emergency calls</p>
              </div>
            </div>
            <a href="tel:+1234567890" className="btn-outline border-white text-white hover:bg-white hover:text-accent-600 cursor-hover">
              Call Now: (123) 456-7890
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Click on any service to learn more about what we offer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white to-neutral-50 rounded-2xl shadow-lg border border-neutral-100 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  className="w-full p-8 text-left cursor-hover"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-5xl mb-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-neutral-600 mb-4">{service.shortDesc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-bold text-lg">{service.pricing}</span>
                        <span className="text-primary-600 font-semibold flex items-center">
                          {expandedService === service.id ? 'Show Less' : 'Learn More'}
                          <svg
                            className={`w-5 h-5 ml-2 transform transition-transform ${
                              expandedService === service.id ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {expandedService === service.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 border-t border-neutral-200 pt-6">
                        <p className="text-neutral-700 mb-6">{service.fullDesc}</p>
                        <h4 className="font-bold text-lg mb-4">What's Included:</h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start">
                              <svg className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="text-neutral-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Link to="/booking" className="btn-primary cursor-hover">
                          Book This Service
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="section-padding bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              No hidden fees. No surprises. Just honest, upfront pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative p-8 rounded-2xl shadow-lg ${
                  tier.popular
                    ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white scale-105 border-4 border-accent-400'
                    : 'bg-white border border-neutral-200'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-accent-500 text-white text-sm font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <h3 className={`text-2xl font-bold mb-2 ${tier.popular ? 'text-white' : 'text-neutral-900'}`}>
                  {tier.name}
                </h3>
                <p className={`mb-6 ${tier.popular ? 'text-white/90' : 'text-neutral-600'}`}>
                  {tier.description}
                </p>

                <div className="mb-6">
                  <span className="text-5xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-xl">{tier.period}</span>}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <svg
                        className={`w-5 h-5 mr-2 flex-shrink-0 mt-0.5 ${
                          tier.popular ? 'text-accent-400' : 'text-primary-600'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className={tier.popular ? 'text-white' : 'text-neutral-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/booking"
                  className={`block w-full text-center py-4 rounded-full font-semibold transition-all cursor-hover ${
                    tier.popular
                      ? 'bg-white text-primary-600 hover:bg-accent-400 hover:text-white'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-neutral-600">
              From initial contact to job completion, we make it easy
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 to-accent-500 hidden md:block" />

            <div className="space-y-12">
              {[
                { step: 1, title: 'Contact Us', desc: 'Call, email, or book online 24/7' },
                { step: 2, title: 'Schedule Service', desc: 'Choose a convenient time or get emergency service' },
                { step: 3, title: 'Expert Arrives', desc: 'Licensed technician arrives on time with proper equipment' },
                { step: 4, title: 'Diagnosis & Quote', desc: 'Thorough inspection with transparent pricing' },
                { step: 5, title: 'Complete Work', desc: 'Professional service with quality guarantee' },
                { step: 6, title: 'Follow-Up', desc: 'Ensure satisfaction and provide warranty' },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative flex items-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg mr-6 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-neutral-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Don't wait for small problems to become big disasters. Contact us today!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/booking" className="btn-secondary text-lg cursor-hover">
              Book Appointment
            </Link>
            <a href="tel:+1234567890" className="btn-outline text-lg border-white text-white hover:bg-white hover:text-primary-900 cursor-hover">
              Call (123) 456-7890
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
