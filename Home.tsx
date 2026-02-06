import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Leaf, Shield, Heart, Sparkles, ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Home() {
  const highlights = [
    {
      icon: Leaf,
      title: '100% Natural',
      description: 'Pure ingredients from nature, nothing artificial'
    },
    {
      icon: Shield,
      title: 'Zero Chemicals',
      description: 'No harmful additives or synthetic compounds'
    },
    {
      icon: Heart,
      title: 'Vegan Ingredients',
      description: 'Cruelty-free and plant-based formulations'
    },
    {
      icon: Sparkles,
      title: 'Made in Malaysia',
      description: 'Proudly manufactured locally with care'
    }
  ];

  const values = [
    'No China OEM Manufacturing',
    'Ethical & Transparent Production',
    'Quality-Tested Ingredients',
    'Sustainable Practices'
  ];

  return (
    <div className="bg-white">
      <SEO
        title="100% Natural Wellness Products Made in Malaysia"
        description="VERDELIFE offers premium 100% natural, vegan wellness products made in Malaysia. Discover our Oil Pulling Oral Pure Oil with pure coconut oil, peppermint, and clove. Zero chemicals, ethical production."
        path="/"
        keywords="natural wellness malaysia, oil pulling, made in malaysia, vegan products, natural oral care, melaka wellness"
      />
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1681006995427-4d6b17c2c4e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYXZlcyUyMG5hdHVyYWwlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MDQxODQ4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Natural green background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-emerald-700/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Pure. Natural.<br />Made in Malaysia.
            </h1>
            <p className="text-xl md:text-2xl text-emerald-50 mb-8 max-w-2xl mx-auto">
              Experience the power of nature with VERDELIFE's 100% natural wellness products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/product"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-800 font-semibold rounded-full hover:bg-emerald-50 transition-all hover:scale-105"
              >
                Explore Our Product
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-800 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Welcome to VERDELIFE
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At VERDELIFE, we believe in the power of nature to enhance your well-being. 
                Our commitment is to provide 100% natural, vegan wellness products that are 
                free from chemicals and manufactured right here in Malaysia with the highest 
                standards of quality and care.
              </p>
            </motion.div>
          </div>

          {/* Key Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-emerald-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
                Featured Product
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
                Oil Pulling<br />Oral Pure Oil
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our flagship product combines pure coconut oil with refreshing peppermint 
                and protective clove. Experience the ancient Ayurvedic practice of oil 
                pulling with our 100% natural formula.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <Check className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">100% Pure Coconut Oil Base</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Natural Peppermint & Clove Extract</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Vegan & Chemical-Free</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Made in Malaysia</span>
                </li>
              </ul>
              <Link
                to="/product"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all hover:scale-105"
              >
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-3xl flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-48 h-48 bg-white rounded-2xl shadow-2xl mx-auto mb-6 flex items-center justify-center">
                    <span className="text-emerald-600 font-bold text-lg">Product Image</span>
                  </div>
                  <p className="text-gray-600 text-sm italic">
                    [Product image placeholder - Replace with actual product image]
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why VERDELIFE Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-96 rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1767439737266-8dbd3041bf2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxheXNpYSUyMG5hdHVyZSUyMHRyb3BpY2FsfGVufDF8fHx8MTc3MDQxODQ4NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Malaysia nature"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose VERDELIFE?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We stand apart from mass-produced wellness brands. Every VERDELIFE product 
                is manufactured in Malaysia under strict quality control, ensuring you 
                receive only the purest, most effective natural ingredients.
              </p>
              <div className="space-y-4 mb-8">
                {values.map((value, index) => (
                  <motion.div
                    key={value}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center bg-emerald-50 rounded-lg p-4"
                  >
                    <Check className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{value}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">
                <strong className="text-emerald-600">We reject China OEM manufacturing</strong> because 
                we believe in full transparency and control over our production process. 
                When you choose VERDELIFE, you're choosing quality, ethics, and genuine Malaysian craftsmanship.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Natural Wellness?
            </h2>
            <p className="text-xl text-emerald-50 mb-8">
              Join us on our journey to bring more natural products to Malaysia and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/product"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-800 font-semibold rounded-full hover:bg-emerald-50 transition-all hover:scale-105"
              >
                View Our Product
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-800 transition-all"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}