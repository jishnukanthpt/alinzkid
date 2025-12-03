import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Handle scroll effect for navbar
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Artists', path: '/artists' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Locations', path: '/locations' },
    ];

    return (
        <div className="min-h-screen bg-dark-main">
            {/* Navbar */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black shadow-2xl' : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="text-2xl font-heading text-white"
                            >
                                <span className="text-gold">GODNA</span> TATTOO
                            </motion.div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`text-sm font-semibold transition-colors ${location.pathname === link.path
                                        ? 'text-gold'
                                        : 'text-gray-300 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                to="/booking"
                                className="px-6 py-2 bg-gold hover:bg-gold/90 text-dark-main font-bold rounded-lg transition-all transform hover:scale-105"
                            >
                                Book Now
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-white"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black border-t border-gray-800"
                    >
                        <div className="container mx-auto px-4 py-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block py-2 text-sm font-semibold ${location.pathname === link.path
                                        ? 'text-gold'
                                        : 'text-gray-300'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                to="/booking"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block w-full px-6 py-3 bg-gold text-dark-main font-bold rounded-lg text-center"
                            >
                                Book Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </motion.nav>

            {/* Main Content */}
            <main className="pt-20">{children}</main>

            {/* Footer */}
            <footer className="bg-black border-t border-gray-900 mt-20">
                <div className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Brand */}
                        <div>
                            <h3 className="text-2xl font-heading text-white mb-4">
                                <span className="text-gold">GODNA</span>S TATTOO
                            </h3>
                            <p className="text-gray-400 text-sm">
                                Crafting memories through ink. Award-winning artists, custom designs, and a commitment to excellence.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-heading text-white mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {navLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="text-gray-400 hover:text-gold text-sm transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-lg font-heading text-white mb-4">Contact</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li>Email: info@GODNATATTOOS.com</li>
                                <li>Phone: (555) 123-4567</li>
                                <li>Hours: Mon-Sat, 10AM-8PM</li>
                            </ul>
                        </div>

                        {/* Academy Promo */}
                        <div>
                            <h4 className="text-lg font-heading text-white mb-6">Join Our Academy</h4>
                            <p className="text-gray-400 text-sm mb-4">
                                Learn the art of tattooing from the masters. Comprehensive courses for beginners and advanced artists.
                            </p>
                            <Link
                                to="/academy"
                                className="inline-block px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-dark-main transition-colors duration-300 rounded-sm font-semibold"
                            >
                                Start Learning
                            </Link>
                        </div>
                    </div>

                    {/* Social & Copyright */}
                    <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-500 text-sm mb-4 md:mb-0">
                            © 2024 GODNA Tattoo. All rights reserved.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
