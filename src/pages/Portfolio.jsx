import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { portfolio, artists } from '../data/data';

const categories = ['All', 'Realism', 'Geometric', 'Portrait', 'Maori'];

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    // Filter portfolio items based on active category
    const filteredPortfolio = activeFilter === 'All'
        ? portfolio
        : portfolio.filter(item => item.category === activeFilter);

    // Get artist name by ID
    const getArtistName = (artistId) => {
        const artist = artists.find(a => a.id === artistId);
        return artist ? artist.name : 'Unknown Artist';
    };

    // Modal component
    const Modal = ({ item, onClose }) => {
        if (!item) return null;

        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="relative max-w-6xl w-full bg-dark-secondary rounded-lg overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>

                    <div className="grid md:grid-cols-2 gap-6 p-6">
                        {/* Image */}
                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                            <img
                                src={item.imageUrl}
                                alt="Tattoo artwork"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Story & Details */}
                        <div className="flex flex-col justify-center space-y-6">
                            <div>
                                <span className="inline-block px-4 py-1 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-4">
                                    {item.category}
                                </span>
                                <h2 className="text-3xl font-heading text-white mb-2">The Story</h2>
                                <p className="text-gray-400 text-sm mb-4">
                                    Artist: <span className="text-gold">{getArtistName(item.artistId)}</span>
                                </p>
                            </div>

                            <div className="prose prose-invert">
                                <p className="text-gray-300 leading-relaxed">
                                    {item.storyDescription}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-gray-700">
                                <button className="px-8 py-3 bg-gold hover:bg-gold/90 text-dark-main font-semibold rounded-lg transition-all transform hover:scale-105">
                                    Book This Artist
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        );
    };

    return (
        <div className="min-h-screen bg-dark-main py-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl md:text-6xl font-heading text-white mb-4">
                        Our Portfolio
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Every tattoo tells a story. Explore our collection of custom designs and discover the artistry behind each piece.
                    </p>
                </motion.div>

                {/* Filter Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="sticky top-20 z-40 bg-dark-main/95 backdrop-blur-sm py-6 mb-12"
                >
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105 ${activeFilter === category
                                        ? 'bg-gold text-dark-main shadow-lg shadow-gold/50'
                                        : 'bg-dark-secondary text-gray-400 hover:text-white hover:bg-dark-secondary/80'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Masonry Gallery */}
                <motion.div
                    layout
                    className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredPortfolio.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="break-inside-avoid mb-6"
                            >
                                <div
                                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-2xl"
                                    onClick={() => setSelectedImage(item)}
                                >
                                    {/* Image */}
                                    <img
                                        src={item.imageUrl}
                                        alt={`${item.category} tattoo`}
                                        className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                                    />

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            whileHover={{ y: 0, opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <span className="inline-block px-3 py-1 bg-gold text-dark-main text-xs font-bold rounded-full mb-3">
                                                {item.category}
                                            </span>
                                            <h3 className="text-xl font-heading text-white mb-2">
                                                The Story
                                            </h3>
                                            <p className="text-gold text-sm font-semibold">
                                                By {getArtistName(item.artistId)}
                                            </p>
                                            <p className="text-gray-300 text-xs mt-2">
                                                Click to view details
                                            </p>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredPortfolio.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-gray-500 text-xl">
                            No tattoos found in this category.
                        </p>
                    </motion.div>
                )}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <Modal item={selectedImage} onClose={() => setSelectedImage(null)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Portfolio;
