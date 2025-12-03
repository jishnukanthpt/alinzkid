import { motion } from 'framer-motion';
import { Instagram, Award, Star } from 'lucide-react';
import { artists } from '../data/data';

const Artists = () => {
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
                        Meet Our Artists
                    </h1>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        Our award-winning team of tattoo artists brings decades of combined experience and unparalleled artistry to every piece. Each artist specializes in unique styles, ensuring your vision comes to life with precision and passion.
                    </p>
                </motion.div>

                {/* Artists Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {artists.map((artist, index) => (
                        <motion.div
                            key={artist.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-secondary rounded-lg overflow-hidden border border-gray-800 hover:border-gold transition-all group"
                        >
                            <div className="relative h-96 overflow-hidden">
                                <img
                                    src={artist.profileImg}
                                    alt={artist.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-secondary via-transparent to-transparent"></div>

                                {/* Social Icon Overlay */}
                                {artist.instagram && (
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <a
                                            href={artist.instagram}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Open ${artist.name} on Instagram`}
                                            className="w-10 h-10 bg-gold/20 hover:bg-gold/30 rounded-full flex items-center justify-center backdrop-blur-sm"
                                        >
                                            <Instagram className="w-5 h-5 text-gold" />
                                        </a>
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-2xl font-heading text-white mb-2">
                                            {artist.name}
                                        </h3>
                                        <p className="text-gold text-sm font-semibold">
                                            {artist.specialization}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-5 h-5 text-gold fill-gold" />
                                        <span className="text-white font-semibold">5.0</span>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                                        <Award className="w-4 h-4 text-gold" />
                                        <span>10+ Years Experience</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                                        <Star className="w-4 h-4 text-gold" />
                                        <span>500+ Satisfied Clients</span>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                    {artist.id === 1 && "Master of photorealistic portraits and detailed realism. Marcus brings your memories to life with stunning accuracy and emotional depth."}
                                    {artist.id === 2 && "Specializing in sacred geometry and intricate mandala designs. Luna creates harmonious patterns that reflect your spiritual journey."}
                                    {artist.id === 3 && "Expert in traditional Polynesian and Maori tribal art. Kai honors ancestral heritage with authentic cultural designs."}
                                    {artist.id === 4 && "Creative visionary in watercolor and abstract styles. Aria transforms bold ideas into vibrant, flowing masterpieces."}
                                </p>

                                <button className="w-full px-6 py-3 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg transition-all transform hover:scale-105">
                                    Book {artist.name}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-16"
                >
                    <h2 className="text-3xl font-heading text-white mb-4">
                        Not Sure Which Artist to Choose?
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Book a free consultation and we'll match you with the perfect artist for your vision.
                    </p>
                    <button className="px-8 py-3 bg-gold/20 hover:bg-gold/30 text-gold border border-gold rounded-lg font-semibold transition-all">
                        Schedule Consultation
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Artists;
