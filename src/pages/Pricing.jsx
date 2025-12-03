import { motion } from 'framer-motion';
import { Check, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
    const pricingTiers = [
        {
            name: "Small",
            size: "2-4 inches",
            price: "$150 - $300",
            duration: "1-2 hours",
            features: [
                "Single session completion",
                "Simple designs",
                "Black & grey or color",
                "Free touch-up within 6 months",
                "Aftercare kit included"
            ],
            popular: false
        },
        {
            name: "Medium",
            size: "4-8 inches",
            price: "$300 - $800",
            duration: "2-4 hours",
            features: [
                "1-2 sessions",
                "Moderate detail work",
                "Custom design consultation",
                "Black & grey or color",
                "Free touch-up within 6 months",
                "Aftercare kit included",
                "Digital design preview"
            ],
            popular: true
        },
        {
            name: "Large",
            size: "8-12 inches",
            price: "$800 - $2,000",
            duration: "4-8 hours",
            features: [
                "2-4 sessions",
                "Highly detailed artwork",
                "Premium custom design",
                "Black & grey or color",
                "Free touch-ups for 1 year",
                "Aftercare kit included",
                "Digital design preview",
                "Priority booking"
            ],
            popular: false
        },
        {
            name: "Full Sleeve / Back",
            size: "12+ inches",
            price: "$2,000+",
            duration: "Multiple sessions",
            features: [
                "4-10+ sessions",
                "Masterpiece-level detail",
                "Comprehensive design process",
                "Black & grey or color",
                "Free touch-ups for 2 years",
                "Premium aftercare kit",
                "3D design visualization",
                "Priority booking",
                "Dedicated artist"
            ],
            popular: false
        }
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
                        Transparent Pricing
                    </h1>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
                        Quality artistry at fair prices. All packages include consultation, custom design, and aftercare support. Final pricing depends on complexity, placement, and artist selection.
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 rounded-full">
                        <Sparkles className="w-4 h-4 text-gold" />
                        <span className="text-gold text-sm font-semibold">
                            $100 deposit required to secure your appointment
                        </span>
                    </div>
                </motion.div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
                    {pricingTiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-dark-secondary rounded-lg p-6 border-2 transition-all hover:scale-105 ${tier.popular
                                    ? 'border-gold shadow-lg shadow-gold/20'
                                    : 'border-gray-800 hover:border-gold/50'
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <span className="px-4 py-1 bg-gold text-dark-main text-xs font-bold rounded-full flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-dark-main" />
                                        MOST POPULAR
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-heading text-white mb-2">
                                    {tier.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">{tier.size}</p>
                                <div className="text-4xl font-heading text-gold mb-2">
                                    {tier.price}
                                </div>
                                <p className="text-gray-500 text-sm">{tier.duration}</p>
                            </div>

                            <ul className="space-y-3 mb-6">
                                {tier.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                        <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/booking"
                                className={`block w-full px-6 py-3 rounded-lg font-bold text-center transition-all ${tier.popular
                                        ? 'bg-gold hover:bg-gold/90 text-dark-main'
                                        : 'bg-gold/20 hover:bg-gold/30 text-gold border border-gold'
                                    }`}
                            >
                                Book Now
                            </Link>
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
                        <h2 className="text-2xl font-heading text-white mb-6">
                            What's Included in Every Package
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gold mb-3">
                                    Before Your Session
                                </h3>
                                <ul className="space-y-2 text-gray-400 text-sm">
                                    <li>• Free consultation (30 minutes)</li>
                                    <li>• Custom design creation</li>
                                    <li>• Design revisions until perfect</li>
                                    <li>• Placement guidance</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gold mb-3">
                                    During & After
                                </h3>
                                <ul className="space-y-2 text-gray-400 text-sm">
                                    <li>• Hospital-grade sterilization</li>
                                    <li>• Premium ink & equipment</li>
                                    <li>• Professional aftercare kit</li>
                                    <li>• 24/7 aftercare support</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <p className="text-gray-400 text-sm mb-4">
                            Need a custom quote for a unique project?
                        </p>
                        <Link
                            to="/booking"
                            className="inline-block px-8 py-3 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg transition-all"
                        >
                            Get Custom Quote
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Pricing;
