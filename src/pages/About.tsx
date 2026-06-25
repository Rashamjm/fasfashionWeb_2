import { Link } from 'react-router-dom';
import { Heart, Award, Leaf, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Fashion',
      description: 'Every dress is chosen with love and an eye for what makes women feel confident and beautiful.'
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'We partner with trusted manufacturers who share our commitment to craftsmanship and durability.'
    },
    {
      icon: Leaf,
      title: 'Sustainable Choices',
      description: 'We are working toward more eco-friendly packaging and responsibly sourced materials.'
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Your happiness is our priority. Our support team is always ready to help you find the perfect fit.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 sm:py-32 bg-stone-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero-dress.jpg"
            alt="Fashion background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase">Our Story</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              Elegance for Every Woman
            </h1>
            <p className="text-lg text-stone-300 max-w-2xl mx-auto">
              Fasfashion is a Sri Lankan online boutique born from a love for local elegance. We bring you beautiful dresses for weddings, Avurudu, office, and everyday island life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="/images/dress-5.jpg"
                alt="Our boutique"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Made for Sri Lankan Women</h2>
              <p className="text-stone-600 leading-relaxed">
                Fasfashion celebrates the modern Sri Lankan woman. Our pieces are chosen to suit tropical climates, island celebrations, and local occasions — from temple visits and office days to weddings and beach getaways.
              </p>
              <p className="text-stone-600 leading-relaxed">
                We work with trusted suppliers to bring you breathable cottons, elegant evening wear, and versatile frocks at prices that make sense for Sri Lankan shoppers. Island-wide delivery makes it easy to shop from Colombo to Jaffna.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-amber-700 text-white px-8 py-4 rounded-md font-medium hover:bg-amber-800 transition-colors"
              >
                Explore Collection
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Our Values</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">The principles that guide everything we do at fasfashion.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm text-center"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-amber-700" size={28} />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900 mb-3">{value.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '10K+', label: 'Happy Customers' },
              { value: '500+', label: 'Dresses Sold' },
              { value: '30+', label: 'Countries Shipped' },
              { value: '4.9', label: 'Average Rating' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="font-serif text-4xl sm:text-5xl font-bold text-amber-700 mb-2">{stat.value}</div>
                <div className="text-stone-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
