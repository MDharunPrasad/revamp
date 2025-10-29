import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { useState } from 'react'

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly')

  const plans = [
    {
      name: 'Starter Plan',
      price: {
        monthly: '₹49,000',
        annual: '₹4,90,000',
      },
      description: 'Perfect for startups and small businesses',
      features: [
        'Responsive website (up to 5 pages)',
        'Modern UI/UX design',
        'Mobile-first development',
        'Basic SEO optimization',
        'Contact form integration',
        '1 month support',
        'Source code delivery',
        'Deployment assistance',
      ],
      recommended: false,
      cta: 'Build Now',
      color: 'from-gray-100 to-gray-200',
      textColor: 'text-gray-900',
    },
    {
      name: 'Pro Plan',
      price: {
        monthly: '₹59,000',
        annual: '₹5,90,000',
      },
      description: 'Ideal for growing businesses',
      features: [
        'Everything in Starter',
        'Advanced animations & interactions',
        'CMS integration (Contentful/Strapi)',
        'API integration (up to 3)',
        'Performance optimization',
        'Advanced SEO & analytics',
        '3 months support',
        'Training & documentation',
        'Priority bug fixes',
      ],
      recommended: true,
      cta: 'Build Now',
      color: 'from-orange-500 to-pink-600',
      textColor: 'text-white',
    },
    {
      name: 'Custom Plan',
      price: {
        monthly: 'Let\'s Talk',
        annual: 'Let\'s Talk',
      },
      description: 'Tailored solutions for enterprises',
      features: [
        'Everything in Pro',
        'Custom full-stack development',
        'Boomi integration services',
        'Complex workflows & automation',
        'Dedicated project manager',
        'Scalable cloud architecture',
        'Security audit & compliance',
        '6-12 months support',
        '24/7 priority support',
      ],
      recommended: false,
      cta: 'Talk to Us',
      color: 'from-purple-500 to-indigo-600',
      textColor: 'text-white',
    },
  ]

  const addons = [
    { name: 'E-commerce Integration', price: '₹25,000', icon: '🛒' },
    { name: 'Payment Gateway Setup', price: '₹15,000', icon: '💳' },
    { name: 'Custom Dashboard', price: '₹40,000', icon: '📊' },
    { name: 'Mobile App (React Native)', price: '₹1,50,000', icon: '📱' },
    { name: 'Additional Boomi Process', price: '₹30,000', icon: '⚡' },
    { name: 'Extended Support (per month)', price: '₹10,000', icon: '🛠️' },
  ]

  const faqs = [
    {
      question: 'What is included in the support period?',
      answer: 'Support includes bug fixes, minor updates, performance monitoring, and technical assistance. We ensure your application runs smoothly throughout the support period.',
    },
    {
      question: 'Can I upgrade my plan later?',
      answer: 'Absolutely! You can upgrade to a higher plan at any time. We\'ll credit your existing payment toward the new plan.',
    },
    {
      question: 'Do you offer custom pricing for specific requirements?',
      answer: 'Yes, our Custom Plan is designed for unique business needs. Contact us to discuss your requirements and get a tailored quote.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept bank transfers, UPI, credit/debit cards, and international wire transfers. Payment terms can be discussed based on project scope.',
    },
    {
      question: 'Is there a refund policy?',
      answer: 'We offer a satisfaction guarantee. If you\'re not happy with the initial design mockups, we\'ll refund your deposit. After development begins, refunds are prorated based on work completed.',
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
              Find the right plan for your <span className="gradient-text">needs</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Transparent pricing with no hidden fees. Start building your dream project today.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center bg-white rounded-full p-1 shadow-lg">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  billingCycle === 'annual'
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Save 15%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <AnimatedSection className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-3xl overflow-hidden ${
                  plan.recommended
                    ? 'shadow-2xl scale-105 md:scale-110 z-10'
                    : 'shadow-lg'
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-primary text-white text-center py-2 text-sm font-semibold">
                    MOST POPULAR
                  </div>
                )}

                <div className={`bg-gradient-to-br ${plan.color} ${plan.textColor} p-8 ${plan.recommended ? 'pt-14' : ''}`}>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className={`${plan.textColor === 'text-white' ? 'text-white/90' : 'text-gray-600'} mb-6`}>
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      {plan.price[billingCycle]}
                    </div>
                    {plan.price[billingCycle] !== "Let's Talk" && (
                      <div className={`text-sm ${plan.textColor === 'text-white' ? 'text-white/80' : 'text-gray-500'}`}>
                        per project
                      </div>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    className={`block w-full text-center py-3 px-6 rounded-full font-semibold transition-all ${
                      plan.recommended
                        ? 'bg-white text-gray-900 hover:shadow-xl hover:scale-105'
                        : 'bg-gradient-primary text-white hover:shadow-xl hover:scale-105'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>

                <div className="bg-white p-8">
                  <h4 className="font-semibold mb-4 text-gray-900">What's included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-600">
              All plans include source code, deployment, and training. 
              <Link to="/contact" className="gradient-text font-semibold ml-1">
                Contact us
              </Link> for custom requirements.
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Add-ons Section */}
      <AnimatedSection className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Popular <span className="gradient-text">Add-ons</span>
            </h2>
            <p className="text-xl text-gray-600">
              Extend your project with additional features
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl mb-2">{addon.icon}</div>
                    <h3 className="font-semibold text-lg mb-2">{addon.name}</h3>
                    <p className="text-2xl font-bold gradient-text">{addon.price}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold text-lg mb-3 text-gray-900">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link
              to="/contact"
              className="inline-flex items-center text-lg font-semibold gradient-text hover:opacity-80 transition-opacity"
            >
              Contact our team
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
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
              Ready to bring your vision to life?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss your project and create something amazing together
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold bg-white text-gray-900 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Start Your Project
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

export default Pricing
