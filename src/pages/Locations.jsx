import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { cities } from '../data/data';
import { Link } from 'react-router-dom';

const Locations = () => {
    const studioHours = [
        { day: 'Monday - Friday', hours: '10:00 AM - 8:00 PM' },
        { day: 'Saturday', hours: '10:00 AM - 6:00 PM' },
        { day: 'Sunday', hours: 'By Appointment Only' }
    ];

    return (
        <div className="min-h-screen bg-dark-main py-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-heading text-white mb-4">
                        Our Locations
                    </h1>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        Visit one of our premium studios across the country. Each location features state-of-the-art facilities, award-winning artists, and a welcoming atmosphere designed for your comfort.
                    </p>
                </motion.div>

                {/* Locations Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
                    {cities.map((city, index) => (
                        <motion.div
                            key={city.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-secondary rounded-lg overflow-hidden border border-gray-800 hover:border-gold transition-all group"
                        >
                            {/* City Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={city.image}
                                    alt={city.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-secondary via-transparent to-transparent"></div>
                                <div className="absolute bottom-4 left-4">
                                    <h3 className="text-3xl font-heading text-white">
                                        {city.name}
                                    </h3>
                                </div>
                            </div>

                            {/* Location Details */}
                            <div className="p-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="text-gray-300">{city.address}</p>
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(city.address)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gold text-sm hover:underline mt-1 inline-block"
                                        >
                                            Get Directions →
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                                    <a href="tel:+15551234567" className="text-gray-300 hover:text-gold transition-colors">
                                        (555) 123-4567
                                    </a>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                                    <a href={`mailto:${city.name.toLowerCase().replace(' ', '')}@alienstattoo.com`} className="text-gray-300 hover:text-gold transition-colors">
                                        {city.name.toLowerCase().replace(' ', '')}@alienstattoo.com
                                    </a>
                                </div>

                                <div className="pt-4 border-t border-gray-700">
                                    <div className="flex items-start gap-3 mb-3">
                                        <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                                        <div className="space-y-1">
                                            {studioHours.map((schedule, i) => (
                                                <div key={i} className="flex justify-between gap-4 text-sm">
                                                    <span className="text-gray-400">{schedule.day}</span>
                                                    <span className="text-gray-300 font-semibold">{schedule.hours}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    to="/booking"
                                    className="block w-full px-6 py-3 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg text-center transition-all transform hover:scale-105 mt-4"
                                >
                                    Book at {city.name}
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="bg-dark-secondary rounded-lg p-8 border border-gray-800">
                        <h2 className="text-2xl font-heading text-white mb-6 text-center">
                            What to Expect at Our Studios
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MapPin className="w-8 h-8 text-gold" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    Prime Locations
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Conveniently located in major cities with easy access and parking
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Clock className="w-8 h-8 text-gold" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    Flexible Hours
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Extended hours and weekend appointments to fit your schedule
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Phone className="w-8 h-8 text-gold" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    24/7 Support
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Round-the-clock aftercare support and emergency assistance
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <p className="text-gray-400 mb-4">
                            Can't make it to a studio? We also offer private sessions.
                        </p>
                        <Link
                            to="/booking"
                            className="inline-block px-8 py-3 bg-gold/20 hover:bg-gold/30 text-gold border border-gold rounded-lg font-semibold transition-all"
                        >
                            Inquire About Private Sessions
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Locations;
