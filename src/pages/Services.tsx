import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

const Services = () => {
  const services = [
    {
      title: 'Full-Stack Development',
      tagline: 'Build Scalable, Modern Web Applications',
      description: 'Transform your ideas into powerful, scalable web applications using cutting-edge technologies. We specialize in creating robust solutions that grow with your business.',
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      features: [
        'Frontend Development (React, Next.js, Vue)',
        'Backend Development (Node.js, Python, Java)',
        'Database Design (PostgreSQL, MongoDB, MySQL)',
        'RESTful & GraphQL APIs',
        'Microservices Architecture',
        'Cloud Deployment (AWS, Azure, GCP)',
        'Progressive Web Apps (PWA)',
        'Real-time Applications (WebSocket)',
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
      color: 'from-orange-400 to-pink-400',
    },
    {
      title: 'Boomi Integration',
      tagline: 'Connect Your Enterprise Systems Seamlessly',
      description: 'Streamline your business operations with powerful Boomi integrations. We connect disparate systems, automate workflows, and enable real-time data synchronization across your organization.',
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      features: [
        'API & Application Integration',
        'Data Mapping & Transformation',
        'Workflow Automation',
        'Real-time Data Synchronization',
        'B2B/EDI Integration',
        'Cloud & On-premise Connectivity',
        'Master Data Management',
        'Integration Monitoring & Analytics',
      ],
      technologies: ['Boomi', 'REST API', 'SOAP', 'EDI', 'Salesforce', 'SAP', 'NetSuite', 'ServiceNow'],
      color: 'from-pink-400 to-purple-400',
    },
    {
      title: 'UI/UX Design',
      tagline: 'Create Beautiful, Intuitive User Experiences',
      description: 'Design is not just how it looks, but how it works. We craft user-centered designs that are both aesthetically pleasing and functionally superior, driving engagement and conversions.',
      icon: (
        <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      features: [
        'User Research & Analysis',
        'Information Architecture',
        'Wireframing & Prototyping',
        'Visual Design & Branding',
        'Interaction Design',
        'Usability Testing',
        'Design Systems',
        'Responsive & Accessible Design',
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'After Effects', 'Framer', 'Maze'],
      color: 'from-purple-400 to-indigo-400',
    },
  ]

  const benefits = [
    { icon: '🚀', title: 'Faster Time to Market', description: 'Launch products 2-3x faster with our agile approach' },
    { icon: '💰', title: 'Cost Effective', description: 'Save 40% compared to building in-house teams' },
    { icon: '🔒', title: 'Secure & Compliant', description: 'Enterprise-grade security and compliance standards' },
    { icon: '📈', title: 'Scalable Solutions', description: 'Build once, scale infinitely with cloud-native architecture' },
  ]

  const process = [
    { step: '01', title: 'Consultation', description: 'Understand your needs and goals' },
    { step: '02', title: 'Planning', description: 'Create detailed project roadmap' },
    { step: '03', title: 'Execution', description: 'Agile development with regular updates' },
    { step: '04', title: 'Launch', description: 'Deploy and optimize for success' },
    { step: '05', title: 'Support', description: 'Ongoing maintenance and improvements' },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-primary opacity-10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-primary opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive technology solutions to accelerate your digital transformation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Details */}
      {services.map((service, index) => (
        <AnimatedSection
          key={service.title}
          className={`py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl text-white mb-6 shadow-xl`}>
                  {service.icon}
                </div>
                
                <h2 className="text-4xl font-bold mb-4">{service.title}</h2>
                <p className="text-lg gradient-text font-semibold mb-4">{service.tagline}</p>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">{service.description}</p>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4">What We Offer:</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Technologies:</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 rounded-3xl blur-2xl`}></div>
                  <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                    <img
                      src={`https://images.unsplash.com/photo-${
                        index === 0 ? '1498050108023-c5249f4df085' :
                        index === 1 ? '1551288049-bebda4e38f71' :
                        '1561070791-2526d30994b5'
                      }?w=800&q=80`}
                      alt={service.title}
                      className="rounded-2xl w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}

      {/* Benefits Section */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose <span className="gradient-text">GigLabs</span>
            </h2>
            <p className="text-xl text-gray-600">
              We deliver measurable results that drive business growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Process Section */}
      <AnimatedSection className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-600">
              A streamlined approach to deliver exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary text-white rounded-full text-2xl font-bold mb-4 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-orange-300 to-pink-300 -translate-x-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Request a quote and let's discuss how we can help your business grow
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold bg-white text-gray-900 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Request a Quote
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services
