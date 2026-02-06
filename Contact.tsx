import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { SEO } from '../components/SEO';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'WhatsApp',
      value: '+60 11-7255 2201',
      link: 'https://wa.me/601172552201'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'verdelife.fit@gmail.com',
      link: 'mailto:verdelife.fit@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Melaka, Malaysia',
      link: null
    }
  ];

  return (
    <div className="bg-white">
      <SEO
        title="Contact Us - Get In Touch"
        description="Contact VERDELIFE for inquiries about our natural wellness products. WhatsApp: +60 11-7255 2201. Email: verdelife.fit@gmail.com. Located in Melaka, Malaysia."
        path="/contact"
        keywords="contact verdelife, order oil pulling malaysia, whatsapp verdelife, melaka natural products"
      />
      <Toaster position="top-center" richColors />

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
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Have questions about our products? Want to learn more about VERDELIFE? 
              We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                    target={info.title === 'WhatsApp' ? '_blank' : undefined}
                    rel={info.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-gray-600 font-medium">{info.value}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Quick Actions */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                    placeholder="Tell us what you'd like to know..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="mr-2 w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Quick Actions
              </h2>

              <div className="space-y-6">
                {/* WhatsApp Card */}
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Order via WhatsApp
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Get instant responses to your questions and place orders directly 
                        through WhatsApp.
                      </p>
                      <a
                        href="https://wa.me/601172552201?text=Hi%2C%20I%27m%20interested%20in%20VERDELIFE%20products"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Email Us
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Prefer email? Send us your inquiries and we'll respond within 24-48 hours.
                      </p>
                      <a
                        href="mailto:verdelife.fit@gmail.com"
                        className="inline-flex items-center px-6 py-3 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 transition-colors"
                      >
                        Send Email
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Info */}
                <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white">
                  <h3 className="text-xl font-semibold mb-4">
                    Business Information
                  </h3>
                  <div className="space-y-2 text-emerald-50">
                    <p><strong className="text-white">Company:</strong> VERDE LIFE FIT SOLUTIONS</p>
                    <p><strong className="text-white">SSM Registration:</strong> 003751383-P</p>
                    <p><strong className="text-white">Location:</strong> Melaka, Malaysia</p>
                    <p><strong className="text-white">Website:</strong> www.verdelife.fit</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Follow Us on Social Media
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Stay updated with our latest products, wellness tips, and special offers
            </p>
            
            <div className="flex justify-center gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-white rounded-2xl">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📱</span>
                </div>
                <p className="text-sm font-medium text-gray-700">TikTok</p>
                <p className="text-xs text-gray-500 mt-1">(Coming Soon)</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-white rounded-2xl">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📷</span>
                </div>
                <p className="text-sm font-medium text-gray-700">Instagram</p>
                <p className="text-xs text-gray-500 mt-1">(Coming Soon)</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-white rounded-2xl">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">👍</span>
                </div>
                <p className="text-sm font-medium text-gray-700">Facebook</p>
                <p className="text-xs text-gray-500 mt-1">(Coming Soon)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-16 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <details className="bg-white rounded-lg p-6 shadow-md">
                <summary className="font-semibold text-gray-900 cursor-pointer">
                  How can I order VERDELIFE products?
                </summary>
                <p className="mt-3 text-gray-600">
                  You can order via WhatsApp at +60 11-7255 2201 or through our Shopee store 
                  (link coming soon). Simply contact us with your order details.
                </p>
              </details>

              <details className="bg-white rounded-lg p-6 shadow-md">
                <summary className="font-semibold text-gray-900 cursor-pointer">
                  Do you ship nationwide in Malaysia?
                </summary>
                <p className="mt-3 text-gray-600">
                  Yes, we ship to all states in Malaysia. Shipping details and costs will be 
                  provided when you place your order.
                </p>
              </details>

              <details className="bg-white rounded-lg p-6 shadow-md">
                <summary className="font-semibold text-gray-900 cursor-pointer">
                  Are your products really 100% natural?
                </summary>
                <p className="mt-3 text-gray-600">
                  Absolutely! We use only pure, natural ingredients with zero chemicals, 
                  artificial additives, or synthetic compounds. Full ingredient lists are 
                  available on each product page.
                </p>
              </details>

              <details className="bg-white rounded-lg p-6 shadow-md">
                <summary className="font-semibold text-gray-900 cursor-pointer">
                  Where are your products manufactured?
                </summary>
                <p className="mt-3 text-gray-600">
                  All VERDELIFE products are proudly manufactured in Melaka, Malaysia. 
                  We do not use China OEM manufacturing and maintain full control over our 
                  production process.
                </p>
              </details>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}