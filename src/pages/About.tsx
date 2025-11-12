/**
 * About Page
 * Company story, timeline, team profiles, certifications, and values
 */

import { motion } from 'framer-motion';
import AnimatedCounter from '../components/animations/AnimatedCounter';

const About = () => {
  const timeline = [
    { year: '1998', title: 'Company Founded', description: 'Started as a small family business with 2 technicians' },
    { year: '2005', title: 'First Expansion', description: 'Grew to 20 employees and opened second location' },
    { year: '2010', title: 'Commercial Services', description: 'Expanded into commercial plumbing projects' },
    { year: '2015', title: 'Tech Integration', description: 'Adopted cutting-edge leak detection technology' },
    { year: '2020', title: '24/7 Emergency Service', description: 'Launched round-the-clock emergency response team' },
    { year: '2025', title: 'Industry Leader', description: 'Now serving 5000+ clients with 150+ expert technicians' },
  ];

  const team = [
    {
      name: 'Michael Rodriguez',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      bio: '25+ years of plumbing expertise',
    },
    {
      name: 'Sarah Chen',
      role: 'Operations Director',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Expert in large-scale project management',
    },
    {
      name: 'James Thompson',
      role: 'Lead Master Plumber',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'Certified in all major plumbing systems',
    },
    {
      name: 'Emily Martinez',
      role: 'Customer Experience Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: 'Dedicated to exceptional service',
    },
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Quality First',
      description: 'We never compromise on the quality of our work or materials. Every job is done right the first time.',
    },
    {
      icon: '⚡',
      title: 'Fast Response',
      description: 'Time matters in plumbing. We respond quickly, especially to emergencies, minimizing damage and inconvenience.',
    },
    {
      icon: '💎',
      title: 'Transparent Pricing',
      description: 'No hidden fees or surprise charges. We provide upfront quotes and stick to them.',
    },
    {
      icon: '🤝',
      title: 'Customer Care',
      description: 'Your satisfaction is our priority. We go above and beyond to exceed expectations.',
    },
  ];

  return (
    <div className="about-page pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-accent-400">AquaPro</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              For over 25 years, we've been the trusted name in plumbing services,
              delivering excellence with every project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full font-semibold mb-6">
                Our Story
              </span>
              <h2 className="text-4xl font-bold mb-6">
                Building Trust, <span className="gradient-text">One Pipe at a Time</span>
              </h2>
              <p className="text-lg text-neutral-700 mb-4">
                What started as a small family operation in 1998 has grown into one of
                the region's most trusted plumbing companies. Our founder, Michael Rodriguez,
                began with a simple philosophy: treat every home like your own, and every
                customer like family.
              </p>
              <p className="text-lg text-neutral-700 mb-4">
                Today, with over 150 certified technicians and state-of-the-art equipment,
                we continue to uphold those same values. We've completed over 5,000 projects,
                from simple repairs to complex commercial installations, maintaining a 98%
                customer satisfaction rate.
              </p>
              <p className="text-lg text-neutral-700">
                We're not just plumbers—we're problem solvers, innovators, and your neighbors.
                When you call AquaPro, you're getting decades of expertise combined with a
                genuine commitment to your satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=500&fit=crop"
                alt="Plumber at work"
                className="rounded-2xl shadow-lg h-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=500&fit=crop"
                alt="Team working"
                className="rounded-2xl shadow-lg h-full object-cover mt-12"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Over 25 years of growth, innovation, and commitment to excellence
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-600 to-accent-500 transform -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white p-6 rounded-2xl shadow-lg inline-block">
                      <span className="text-3xl font-bold gradient-text mb-2 block">{item.year}</span>
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                      <p className="text-neutral-600">{item.description}</p>
                    </div>
                  </div>

                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0 relative z-10">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Meet Our <span className="gradient-text">Leadership Team</span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to delivering exceptional service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-2">{member.role}</p>
                <p className="text-neutral-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Core <span className="text-accent-400">Values</span>
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-white/80">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: 25, suffix: '+', label: 'Years Experience' },
              { value: 5000, suffix: '+', label: 'Projects Completed' },
              { value: 98, suffix: '%', label: 'Satisfaction Rate' },
              { value: 150, suffix: '+', label: 'Expert Plumbers' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2.5} />
                <p className="text-neutral-600 text-lg mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">
              Certifications & <span className="gradient-text">Awards</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: 'Licensed & Insured', icon: '🏆' },
              { title: 'EPA Certified', icon: '✅' },
              { title: 'OSHA Compliant', icon: '🛡️' },
              { title: 'BBB A+ Rating', icon: '⭐' },
              { title: 'Master Plumber Certified', icon: '🎓' },
              { title: 'Emergency Response Certified', icon: '🚨' },
              { title: 'Green Plumbing Certified', icon: '🌱' },
              { title: 'Customer Choice Award', icon: '🏅' },
            ].map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-center p-6 bg-gradient-to-br from-white to-neutral-50 rounded-xl shadow-lg border border-neutral-100"
              >
                <div className="text-5xl mb-3">{cert.icon}</div>
                <p className="font-semibold text-neutral-700">{cert.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
