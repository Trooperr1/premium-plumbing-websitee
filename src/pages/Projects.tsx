/**
 * Projects/Gallery Page
 * Filterable project grid with before/after comparisons and case study details
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'emergency';
  beforeImage: string;
  afterImage: string;
  description: string;
  details: string;
  duration: string;
  client: string;
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      title: 'Luxury Kitchen Remodel',
      category: 'residential',
      beforeImage: 'https://images.unsplash.com/photo-1556912167-f556f1f39faa?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop',
      description: 'Complete kitchen plumbing upgrade with modern fixtures',
      details: 'Upgraded all plumbing lines, installed new garbage disposal, dishwasher connections, and premium faucet fixtures. Rerouted water lines for island sink installation.',
      duration: '3 days',
      client: 'Private Residence',
    },
    {
      id: '2',
      title: 'Office Building Renovation',
      category: 'commercial',
      beforeImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
      description: 'Full plumbing system for 5-story office building',
      details: 'Installed complete plumbing infrastructure including water supply, drainage, HVAC integration, and fixture installation for all 5 floors. Project completed on schedule.',
      duration: '6 weeks',
      client: 'TechCorp Inc.',
    },
    {
      id: '3',
      title: 'Emergency Pipe Burst Repair',
      category: 'emergency',
      beforeImage: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
      description: 'Critical pipe burst resolved in 2 hours',
      details: 'Responded within 20 minutes to major pipe burst. Stopped water damage, replaced damaged section, and restored full service. Coordinated with insurance for damage claim.',
      duration: '2 hours',
      client: 'Johnson Family',
    },
    {
      id: '4',
      title: 'Master Bathroom Spa',
      category: 'residential',
      beforeImage: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=600&fit=crop',
      description: 'Luxury spa bathroom with rain shower and heated floors',
      details: 'Custom plumbing for rain shower system, body jets, heated floor radiant system, freestanding tub with thermostatic controls, and dual vanity installation.',
      duration: '5 days',
      client: 'Private Estate',
    },
    {
      id: '5',
      title: 'Restaurant Kitchen Installation',
      category: 'commercial',
      beforeImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&h=600&fit=crop',
      description: 'Commercial kitchen plumbing for new restaurant',
      details: 'Complete commercial kitchen plumbing including grease traps, multiple sinks, dishwasher connections, ice maker lines, and gas line installation for cooking equipment.',
      duration: '2 weeks',
      client: 'Bella Italia Restaurant',
    },
    {
      id: '6',
      title: 'Sewer Line Replacement',
      category: 'emergency',
      beforeImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop',
      description: 'Trenchless sewer line replacement saves landscaping',
      details: 'Used trenchless technology to replace 50 feet of damaged sewer line without destroying the lawn or driveway. Video inspection confirmed complete resolution.',
      duration: '1 day',
      client: 'Anderson Residence',
    },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'residential', label: 'Residential', count: projects.filter(p => p.category === 'residential').length },
    { id: 'commercial', label: 'Commercial', count: projects.filter(p => p.category === 'commercial').length },
    { id: 'emergency', label: 'Emergency', count: projects.filter(p => p.category === 'emergency').length },
  ];

  return (
    <div className="projects-page pt-24">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-accent-400">Portfolio</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Explore our completed projects showcasing quality workmanship and
              satisfied customers across residential and commercial sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-24 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all cursor-hover ${
                  activeFilter === filter.id
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-hover"
                onClick={() => setSelectedProject(project)}
              >
                {/* Before/After Images */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.beforeImage}
                    alt={`${project.title} - Before`}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={project.afterImage}
                    alt={`${project.title} - After`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Before/After Labels */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-sm rounded-full opacity-100 group-hover:opacity-0 transition-opacity">
                    Before
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    After
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-accent-500 text-white text-sm rounded-full font-semibold capitalize">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 mb-4">{project.description}</p>

                  <div className="flex items-center justify-between text-sm text-neutral-500">
                    <span>⏱ {project.duration}</span>
                    <span className="flex items-center text-primary-600 font-semibold">
                      View Details
                      <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-neutral-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Images */}
            <div className="grid grid-cols-2 gap-4 p-6">
              <div>
                <p className="text-sm font-semibold text-neutral-600 mb-2">BEFORE</p>
                <img
                  src={selectedProject.beforeImage}
                  alt="Before"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-600 mb-2">AFTER</p>
                <img
                  src={selectedProject.afterImage}
                  alt="After"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold">{selectedProject.title}</h2>
                <span className="px-4 py-2 bg-accent-500 text-white rounded-full font-semibold capitalize">
                  {selectedProject.category}
                </span>
              </div>

              <p className="text-lg text-neutral-700 mb-6">{selectedProject.description}</p>

              <div className="bg-neutral-50 rounded-xl p-6 mb-6">
                <h3 className="font-bold text-lg mb-3">Project Details</h3>
                <p className="text-neutral-700">{selectedProject.details}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-lg p-4">
                  <p className="text-sm text-primary-600 font-semibold mb-1">Duration</p>
                  <p className="text-2xl font-bold text-primary-900">{selectedProject.duration}</p>
                </div>
                <div className="bg-accent-50 rounded-lg p-4">
                  <p className="text-sm text-accent-600 font-semibold mb-1">Client</p>
                  <p className="text-2xl font-bold text-accent-900">{selectedProject.client}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '5000+', label: 'Projects Completed' },
              { value: '98%', label: 'Customer Satisfaction' },
              { value: '25+', label: 'Years Experience' },
              { value: '150+', label: 'Expert Technicians' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <p className="text-neutral-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
