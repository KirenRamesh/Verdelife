import { motion } from 'motion/react';
import { Leaf, Droplets, Shield, Heart, Sprout, Award } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Philosophy() {
  const principles = [
    {
      icon: Leaf,
      title: '100% Natural Means 100% Natural',
      description: 'When we say natural, we mean it. No synthetic additives, no artificial preservatives, no hidden chemicals. Just pure ingredients as nature intended.',
      details: [
        'Sourced from trusted natural suppliers',
        'No synthetic fragrances or colors',
        'Free from parabens and sulfates',
        'Plant-based and biodegradable'
      ]
    },
    {
      icon: Shield,
      title: 'Why Zero Chemicals Matter',
      description: 'Your body absorbs what you put on it and in it. Harsh chemicals can disrupt your natural balance and cause long-term harm.',
      details: [
        'No harmful additives or toxins',
        'Safe for daily use',
        'Gentle on sensitive systems',
        'Environmentally responsible'
      ]
    },
    {
      icon: Droplets,
      title: 'The Power of Oil Pulling',
      description: 'This ancient Ayurvedic practice has stood the test of time. Oil pulling draws out toxins, removes bacteria, and promotes oral health naturally.',
      details: [
        'Removes harmful bacteria',
        'Supports gum health',
        'Freshens breath naturally',
        'Whitens teeth gently over time'
      ]
    }
  ];

  const differentiators = [
    {
      icon: Award,
      title: 'Quality Over Quantity',
      description: 'We focus on creating exceptional products rather than flooding the market with mediocre options. Every VERDELIFE product is carefully formulated and tested.'
    },
    {
      icon: Heart,
      title: 'Health First',
      description: 'Your well-being is our priority. We never compromise on ingredient quality or safety, even if it means higher production costs.'
    },
    {
      icon: Sprout,
      title: 'Sustainability',
      description: 'We believe in protecting the environment that provides our ingredients. Our practices are designed to be sustainable and eco-friendly.'
    }
  ];

  return (
    <div className="bg-white">
      <SEO
        title="Our Philosophy - Why Natural Wellness Matters"
        description="Discover VERDELIFE's philosophy on natural wellness. Learn why zero chemicals matter, the benefits of oil pulling, and what makes us different from mass-produced brands."
        path="/philosophy"
        keywords="natural wellness philosophy, chemical-free products, sustainable wellness, health first approach, natural vs synthetic"
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Philosophy
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Understanding the natural approach to wellness and why it matters
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We Believe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our core principles guide every decision we make, from ingredient selection 
              to manufacturing processes
            </p>
          </motion.div>

          <div className="space-y-16">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-6">
                    <principle.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {principle.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {principle.description}
                  </p>
                  <ul className="space-y-2">
                    {principle.details.map((detail) => (
                      <li key={detail} className="flex items-start text-gray-700">
                        <span className="text-emerald-600 mr-2">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="aspect-square bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-3xl flex items-center justify-center">
                    <principle.icon className="w-32 h-32 text-emerald-600 opacity-50" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              What Makes VERDELIFE Different
            </h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
              We're not just another wellness brand—we're a movement towards genuine, 
              natural health solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-emerald-50 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mass-Produced vs VERDELIFE */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              The VERDELIFE Difference
            </h2>
            <p className="text-xl text-gray-600">
              Compare mass-produced brands to our natural approach
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mass-Produced Brands */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Mass-Produced Brands
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>Contains synthetic chemicals and preservatives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>Often manufactured in overseas OEM facilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>May include hidden or undisclosed ingredients</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>Prioritizes profit over health</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>Mass production with minimal quality control</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 text-xl">✗</span>
                  <span>Artificial fragrances and colors</span>
                </li>
              </ul>
            </motion.div>

            {/* VERDELIFE */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-emerald-50 rounded-2xl p-8 border-2 border-emerald-600"
            >
              <h3 className="text-2xl font-bold text-emerald-800 mb-6 text-center">
                VERDELIFE
              </h3>
              <ul className="space-y-4 text-gray-800">
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>100% natural</strong> ingredients, zero chemicals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>Made in Malaysia</strong> with full transparency</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>Complete ingredient disclosure</strong> - no secrets</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>Health-first approach</strong> in everything we do</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>Rigorous quality control</strong> at every step</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-3 text-xl">✓</span>
                  <span><strong>Only natural scents</strong> from pure ingredients</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Health, Safety & Sustainability */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Health, Safety & Sustainability
            </h2>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div className="bg-white rounded-2xl p-8 shadow-md">
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">
                  Your Health Matters
                </h3>
                <p>
                  Every ingredient in our products is carefully selected for its natural 
                  benefits and safety profile. We believe that wellness products should 
                  enhance your health, not compromise it with synthetic chemicals or 
                  questionable additives.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-md">
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">
                  Safety First
                </h3>
                <p>
                  We conduct thorough testing to ensure our products are safe for daily use. 
                  Our formulations are gentle yet effective, suitable for most people including 
                  those with sensitive systems. However, we always recommend consulting with 
                  your healthcare provider if you have specific concerns.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-md">
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">
                  Environmental Responsibility
                </h3>
                <p>
                  Sustainability isn't just a buzzword for us—it's a commitment. We source 
                  our ingredients responsibly, minimize waste in our production process, and 
                  use eco-friendly packaging whenever possible. The earth provides our 
                  ingredients, so we must protect it in return.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Join the Natural Wellness Movement
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              At VERDELIFE, we're not just selling products—we're promoting a philosophy 
              of natural, transparent, ethical wellness. When you choose our products, 
              you're choosing to prioritize your health, support local manufacturing, 
              and embrace the power of nature.
            </p>
            <p className="text-lg text-emerald-600 font-semibold">
              Pure. Natural. Made in Malaysia. That's the VERDELIFE way.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}