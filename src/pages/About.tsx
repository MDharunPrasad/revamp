import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

const About = () => {
  const team = [
    { name: 'Alex Morgan', role: 'CEO & Founder', avatar: 'AM', color: 'from-orange-400 to-pink-400' },
    { name: 'Sarah Chen', role: 'Lead Designer', avatar: 'SC', color: 'from-pink-400 to-purple-400' },
    { name: 'David Kumar', role: 'Tech Lead', avatar: 'DK', color: 'from-purple-400 to-indigo-400' },
    { name: 'Emily Rodriguez', role: 'Product Manager', avatar: 'ER', color: 'from-indigo-400 to-blue-400' },
  ]

  const values = [
    {
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and creative solutions',
      icon: '💡',
    },
    {
      title: 'Client Success',
      description: 'Your goals are our goals. We measure success by your results',
      icon: '🎯',
    },
    {
      title: 'Quality Excellence',
      description: 'We never compromise on code quality and design standards',
      icon: '⭐',
    },
    {
      title: 'Agile Mindset',
      description: 'Fast iterations, continuous improvement, and adaptive planning',
      icon: '🚀',
    },
  ]

  const process = [
    {
      phase: 'Discovery',
      title: 'Understanding Your Vision',
      description: 'We dive deep into your business objectives, target audience, and project requirements to create a comprehensive roadmap.',
      tasks: ['Stakeholder interviews', 'Market research', 'Competitive analysis', 'Requirements gathering'],
    },
    {
      phase: 'Design',
      title: 'Crafting the Experience',
      description: 'Our design team creates intuitive, beautiful interfaces that align with your brand and delight your users.',
      tasks: ['Wireframing', 'UI/UX design', 'Prototype creation', 'User testing'],
    },
    {
      phase: 'Development',
      title: 'Building with Excellence',
      description: 'We transform designs into robust, scalable applications using modern technologies and best practices.',
      tasks: ['Architecture planning', 'Agile development', 'Code reviews', 'Testing & QA'],
    },
    {
      phase: 'Delivery',
      title: 'Launching Successfully',
      description: 'We ensure a smooth deployment and provide comprehensive documentation and training.',
      tasks: ['Deployment setup', 'Performance optimization', 'Security audit', 'Team training'],
    },
    {
      phase: 'Support',
      title: 'Continuous Excellence',
      description: 'We provide ongoing maintenance, updates, and improvements to keep your product at its best.',
      tasks: ['Monitoring & analytics', 'Bug fixes', 'Feature enhancements', '24/7 support'],
    },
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
              We merge <span className="gradient-text">creativity</span> with technology
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              At GigLabs, we accelerate your business growth through innovative full-stack development, 
              seamless Boomi integrations, and exceptional UI/UX design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <AnimatedSection className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe that great software should be accessible to everyone. Our mission is to 
                democratize technology by creating powerful, user-friendly solutions that empower 
                businesses of all sizes to compete in the digital age.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Since our founding, we've helped over 500 companies transform their digital presence 
                and achieve measurable results. We're not just a service provider – we're your 
                technology partner committed to your long-term success.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-3xl blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                className="relative rounded-2xl shadow-xl w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Our Approach/Process */}
      <AnimatedSection className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Approach</span>
            </h2>
            <p className="text-xl text-gray-600">
              A proven process from discovery to delivery and beyond
            </p>
          </div>

          <div className="space-y-12">
            {process.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className="relative bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-8">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-primary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                    <div className="text-sm font-semibold gradient-text mb-2">{step.phase}</div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600 mb-6">{step.description}</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {step.tasks.map((task) => (
                        <li key={task} className="flex items-center text-sm text-gray-700">
                          <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl blur-2xl"></div>
                    <img
                      src={`https://images.unsplash.com/photo-${
                        index === 0 ? '1553877522-43269d4ea984' :
                        index === 1 ? '1581291518633-83b4ebd1d83e' :
                        index === 2 ? '1498050108023-c5249f4df085' :
                        index === 3 ? '1517245386807-bb43f82c33c4' :
                        '1556761175-4b46a572b786'
                      }?w=600&q=80`}
                      alt={step.phase}
                      className="relative rounded-2xl shadow-xl w-full h-64 object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Team Section */}
      <AnimatedSection className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-gray-600">
              Talented professionals passionate about your success
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative mb-4 inline-block">
                  <div className={`w-32 h-32 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform`}>
                    {member.avatar}
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-br ${member.color} rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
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
              Ready to work together?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss how we can help accelerate your business growth
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold bg-white text-gray-900 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Get in Touch
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
