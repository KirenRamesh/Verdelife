import { motion } from 'motion/react';
import { useState } from 'react';
import { MessageCircle, ShoppingBag, AlertTriangle, Info, Check, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Product() {
  const [isHovered, setIsHovered] = useState(false);
  const [imageScale, setImageScale] = useState(1);

  const benefits = [
    'Promotes oral health and hygiene',
    'Freshens breath naturally',
    'Supports gum health',
    'Removes toxins through oil pulling',
    'Natural antimicrobial properties',
    'Gentle on sensitive teeth'
  ];

  const handleWhatsAppOrder = () => {
    window.open('https://wa.me/601172552201?text=Hi%2C%20I%27m%20interested%20in%20ordering%20VERDELIFE%20Oil%20Pulling%20Oral%20Pure%20Oil', '_blank');
  };

  return (
    <div className="bg-white">
      <SEO
        title="Oil Pulling Oral Pure Oil - 100% Natural Coconut Oil"
        description="VERDELIFE Oil Pulling Oral Pure Oil - 100ml of pure coconut oil with peppermint and clove. 100% natural, vegan, chemical-free. Made in Malaysia. Order via WhatsApp or Shopee."
        path="/product"
        keywords="oil pulling, coconut oil, oral care, natural mouthwash, peppermint oil, clove oil, ayurvedic oral care, buy oil pulling malaysia"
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
            <span className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Our Flagship Product
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Oil Pulling Oral Pure Oil
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Experience the ancient wisdom of Ayurvedic oil pulling with our 100% natural formula
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Interactive Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="sticky top-24"
            >
              <div
                className="relative bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-3xl p-8 overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                  setIsHovered(false);
                  setImageScale(1);
                }}
                onMouseMove={(e) => {
                  if (isHovered) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width;
                    const y = (e.clientY - rect.top) / rect.height;
                    const scale = 1 + Math.abs(x - 0.5) * 0.2;
                    setImageScale(scale);
                  }
                }}
              >
                <motion.div
                  animate={{
                    scale: imageScale,
                    rotateY: isHovered ? 5 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="aspect-square bg-white rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden"
                >
                  {/* Placeholder for product image */}
                  <div className="text-center p-8">
                    <div className="w-32 h-32 bg-emerald-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Sparkles className="w-16 h-16 text-emerald-600" />
                    </div>
                    <p className="text-emerald-700 font-semibold text-lg mb-2">
                      Product Image Placeholder
                    </p>
                    <p className="text-gray-600 text-sm">
                      Replace with actual product photo
                    </p>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-emerald-600/5 pointer-events-none"
                    />
                  )}
                </motion.div>
                
                <p className="text-center text-gray-500 text-sm mt-4 italic">
                  Hover to interact with product image
                </p>
              </div>
            </motion.div>

            {/* Product Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Product Title and Details */}
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  VERDELIFE<br />
                  Oil Pulling<br />
                  Oral Pure Oil
                </h2>
                <p className="text-xl text-emerald-600 font-semibold mb-2">
                  100 ml
                </p>
                <p className="text-gray-600">
                  Product Of Verdelife
                </p>
              </div>

              {/* Ingredients */}
              <div className="bg-emerald-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-emerald-600" />
                  Ingredients
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  100% pure Cocos Nucifera (Coconut Oil),
                  Mentha Piperita (Peppermint),
                  Eugenia Caryophyllus (Clove).
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-200">
                  <p className="text-emerald-800 font-medium">
                    PURE coconut oil • Mint • cloves
                  </p>
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Benefits
                </h3>
                <ul className="space-y-2">
                  {benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start"
                    >
                      <Check className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Info className="w-5 h-5 mr-2 text-blue-600" />
                  Instructions
                </h3>
                <ol className="space-y-3 text-gray-700">
                  <li className="flex">
                    <span className="font-bold text-blue-600 mr-3">1.</span>
                    <span>Take 1 tablespoon of oil and gently swish in your mouth for 10–15 minutes.</span>
                  </li>
                  <li className="flex">
                    <span className="font-bold text-blue-600 mr-3">2.</span>
                    <span>Do not swallow. Spit into a trash bin and rinse your mouth with warm water.</span>
                  </li>
                  <li className="flex">
                    <span className="font-bold text-blue-600 mr-3">3.</span>
                    <span>Use daily, preferably in the morning before eating or drinking.</span>
                  </li>
                </ol>
              </div>

              {/* Warning */}
              <div className="bg-amber-50 rounded-2xl p-6 border-2 border-amber-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-amber-600" />
                  Warning
                </h3>
                <p className="text-gray-700 mb-2">
                  <strong>Do not spit into the sink.</strong>
                </p>
                <p className="text-gray-700">
                  Dispose in a trash bin to avoid clogging.
                </p>
              </div>

              {/* Best Before */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Best Before
                </h3>
                <p className="text-gray-700">
                  Use within 1-month of opening the seal
                </p>
              </div>

              {/* Order Buttons */}
              <div className="space-y-4 pt-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Order Now
                </h3>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all hover:scale-105"
                >
                  <MessageCircle className="mr-3 w-5 h-5" />
                  Order via WhatsApp
                </button>
                <button
                  className="w-full flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-all hover:scale-105"
                  onClick={() => alert('Shopee link will be added soon!')}
                >
                  <ShoppingBag className="mr-3 w-5 h-5" />
                  Order on Shopee (Coming Soon)
                </button>
                <p className="text-sm text-gray-600 text-center mt-4">
                  Contact: +60 11-7255 2201
                </p>
              </div>

              {/* Website */}
              <div className="text-center pt-4 border-t">
                <a
                  href="https://www.verdelife.fit"
                  className="text-emerald-600 hover:text-emerald-700 font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.verdelife.fit
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Oil Pulling */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Oil Pulling?
            </h2>
            <div className="text-left space-y-4 text-gray-700 leading-relaxed">
              <p>
                Oil pulling is an ancient Ayurvedic practice that involves swishing oil 
                in your mouth to remove bacteria and promote oral hygiene. This traditional 
                technique has been used for thousands of years to maintain dental health naturally.
              </p>
              <p>
                Our formula combines the proven benefits of coconut oil with the refreshing 
                properties of peppermint and the protective qualities of clove, creating a 
                powerful yet gentle oral care solution.
              </p>
              <p>
                Unlike conventional mouthwashes that contain alcohol and artificial chemicals, 
                VERDELIFE Oil Pulling Oral Pure Oil uses only natural ingredients to support 
                your oral health journey.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}