import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Award, Palette, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { testimonials } from '../data/data';

const Home = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const whyUsFeatures = [
        {
            icon: Shield,
            title: 'Safety First',
            description: 'Hospital-grade sterilization and single-use needles. Your health is our priority.',
        },
        {
            icon: Award,
            title: 'Award Winning Artists',
            description: 'Internationally recognized artists with decades of combined experience.',
        },
        {
            icon: Palette,
            title: 'Custom Designs',
            description: 'Every piece is unique. We bring your vision to life with personalized artistry.',
        },
    ];

    return (
        <div className="bg-dark-main">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source
                            src="https://assets.mixkit.co/videos/preview/mixkit-tattoo-artist-working-on-a-client-4894-large.mp4"
                            type="video/mp4"
                        />
                    </video>
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                {/* Hero Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 text-center px-4"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-6xl md:text-8xl font-heading text-white mb-6 tracking-wider"
                    >
                        WE CRAFT <span className="text-gold">MEMORIES</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
                    >
                        Storytelling through ink. Where art meets skin, and memories become eternal.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            to="/portfolio"
                            className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-dark-main font-bold rounded-lg transition-all transform hover:scale-105"
                        >
                            View Portfolio
                        </Link>
                        <Link
                            to="/booking"
                            className="px-8 py-4 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg transition-all transform hover:scale-105"
                        >
                            Book Consultation
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
                >
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
                    </div>
                </motion.div>
            </section>

            {/* Why Us Section */}
            <section className="py-20 bg-dark-secondary">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
                            Why Choose Us
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Excellence in every detail. Experience the difference of true artistry.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {whyUsFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-dark-main p-8 rounded-lg border border-gray-800 hover:border-gold transition-all group"
                            >
                                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold/30 transition-colors">
                                    <feature.icon className="w-8 h-8 text-gold" />
                                </div>
                                <h3 className="text-2xl font-heading text-white mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-dark-main">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
                            Client Stories
                        </h2>
                        <p className="text-gray-400 text-lg">
                            Hear from those who trusted us with their stories
                        </p>
                    </motion.div>

                    <div className="max-w-4xl mx-auto">
                        <div className="relative bg-dark-secondary rounded-lg p-8 md:p-12">
                            <motion.div
                                key={currentTestimonial}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                className="text-center"
                            >
                                <img
                                    src={testimonials[currentTestimonial].image}
                                    alt={testimonials[currentTestimonial].name}
                                    className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-gold"
                                />
                                <p className="text-gray-300 text-lg md:text-xl mb-6 italic">
                                    "{testimonials[currentTestimonial].text}"
                                </p>
                                <h4 className="text-white font-heading text-xl mb-2">
                                    {testimonials[currentTestimonial].name}
                                </h4>
                                <div className="flex justify-center gap-1">
                                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                        <span key={i} className="text-gold text-xl">★</span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Navigation Buttons */}
                            <button
                                onClick={prevTestimonial}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-gold/20 hover:bg-gold/30 rounded-full transition-colors"
                            >
                                <ChevronLeft className="w-6 h-6 text-gold" />
                            </button>
                            <button
                                onClick={nextTestimonial}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-gold/20 hover:bg-gold/30 rounded-full transition-colors"
                            >
                                <ChevronRight className="w-6 h-6 text-gold" />
                            </button>
                        </div>

                        {/* Dots Indicator */}
                        <div className="flex justify-center gap-2 mt-6">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-gold w-8' : 'bg-gray-600'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-dark-gradient">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-heading text-white mb-6">
                            Ready to Start Your Journey?
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                            Book a free consultation with one of our award-winning artists and bring your vision to life.
                        </p>
                        <Link
                            to="/booking"
                            className="inline-block px-10 py-4 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg text-lg transition-all transform hover:scale-105"
                        >
                            Book Your Consultation
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
