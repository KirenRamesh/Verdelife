import { motion } from 'motion/react';
import { Target, Heart, Leaf, Shield, TrendingUp, Award } from 'lucide-react';
import { SEO } from '../components/SEO';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Natural Ingredients',
      description: 'We source only the purest, most potent natural ingredients for our products. Every component is carefully selected and tested for quality and efficacy.'
    },
    {
      icon: Shield,
      title: 'Ethical Production',
      description: 'Our manufacturing process adheres to the highest ethical standards. We believe in transparency, sustainability, and fair practices at every step.'
    },
    {
      icon: Leaf,
      title: 'Transparency',
      description: 'We openly share our ingredient sources, manufacturing processes, and quality control measures. What you see is what you get—pure and simple.'
    }
  ];

  const commitments = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide Malaysians and wellness enthusiasts worldwide with access to genuinely natural, effective wellness products that enhance daily health routines.'
    },
    {
      icon: TrendingUp,
      title: 'Our Vision',
      description: 'To become a trusted leader in natural wellness, expanding our product line while maintaining our commitment to purity, quality, and Made-in-Malaysia excellence.'
    },
    {
      icon: Award,
      title: 'Our Promise',
      description: '100% natural ingredients, zero chemicals, complete transparency, and unwavering commitment to your health and well-being.'
    }
  ];

  return (
    <div className="bg-white">
      <SEO
        title="About Us - Our Mission & Values"
        description="Learn about VERDELIFE's mission to provide 100% natural wellness products made in Malaysia. Discover why we reject China OEM and our commitment to ethical, transparent production."
        path="/about"
        keywords="about verdelife, made in malaysia wellness, ethical production, no china oem, natural product manufacturer melaka"
      />
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About VERDELIFE
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're on a mission to revolutionize wellness through the power of nature, 
              manufactured with pride in Malaysia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
              <p className="leading-relaxed">
                VERDELIFE was born from a simple yet powerful belief: that wellness products 
                should be as pure as nature intended. In a market flooded with mass-produced, 
                chemically-laden alternatives, we saw an opportunity to do things differently.
              </p>
              <p className="leading-relaxed">
                Based in the beautiful state of Melaka, Malaysia, we've built our brand on 
                the foundation of authenticity, quality, and trust. Every product we create 
                reflects our commitment to natural wellness and our pride in Malaysian craftsmanship.
              </p>
              <p className="leading-relaxed">
                VERDELIFE is more than just a brand—it's a philosophy, a way of life that 
                embraces the healing power of nature while respecting our bodies and the environment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Promise */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {commitments.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Reject China OEM */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-8 md:p-12 text-white"
          >
            <h2 className="text-4xl font-bold mb-6">
              Why We Reject China OEM Manufacturing
            </h2>
            <div className="space-y-4 text-emerald-50 leading-relaxed text-lg">
              <p>
                At VERDELIFE, we've made a conscious decision to keep our manufacturing 
                in-house in Malaysia rather than outsourcing to China OEM facilities. 
                Here's why this matters:
              </p>
              <ul className="space-y-3 ml-6">
                <li className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span><strong className="text-white">Complete Quality Control:</strong> We oversee every step 
                  of the production process, ensuring consistency and excellence in every bottle.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span><strong className="text-white">True Transparency:</strong> We know exactly what goes 
                  into our products—no surprises, no hidden ingredients, no cutting corners.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span><strong className="text-white">Support Local Economy:</strong> By manufacturing in 
                  Malaysia, we support local jobs, expertise, and contribute to our nation's economy.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span><strong className="text-white">Authentic Made in Malaysia:</strong> Our products 
                  are genuinely made here, not just labeled or packaged locally.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-3">•</span>
                  <span><strong className="text-white">Ethical Standards:</strong> We maintain labor and 
                  environmental standards that align with our values and Malaysian regulations.</span>
                </li>
              </ul>
              <p className="mt-6 pt-6 border-t border-emerald-500">
                When you choose VERDELIFE, you're choosing a brand that stands behind its 
                products with complete integrity and pride in Malaysian manufacturing excellence.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Vision */}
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
              Looking Ahead
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Our Oil Pulling Oral Pure Oil is just the beginning. We're committed to 
              expanding our product line with more natural wellness solutions that meet 
              the same rigorous standards of purity and quality.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              As we grow, our commitment remains unchanged: to bring you the best of 
              nature, manufactured with pride in Malaysia, and delivered with complete 
              transparency and integrity.
            </p>
            <div className="inline-block bg-emerald-50 rounded-2xl px-8 py-6">
              <p className="text-emerald-800 font-semibold text-lg">
                More natural products coming soon. Stay tuned!
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}