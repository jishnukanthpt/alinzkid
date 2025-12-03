import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, PenTool, Users, Award, CheckCircle, X } from 'lucide-react';

const Academy = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate sending data
        console.log('Application Submitted:', formData);
        setIsSubmitted(true);

        // Reset after delay
        setTimeout(() => {
            setIsSubmitted(false);
            setIsModalOpen(false);
            setFormData({ name: '', phone: '', email: '' });
            alert(`Thank you ${formData.name}! We have received your application. We will contact you at ${formData.email} shortly.`);
        }, 1500);
    };

    const courses = [
        {
            title: "Foundation Course",
            duration: "3 Months",
            level: "Beginner",
            description: "Perfect for aspiring artists with no prior experience. Learn the fundamentals of drawing, hygiene, and machine handling.",
            modules: [
                "History of Tattooing",
                "Hygiene & Sterilization",
                "Drawing Fundamentals",
                "Machine Setup & Tuning",
                "Basic Line Work"
            ]
        },
        {
            title: "Advanced Artistry",
            duration: "6 Months",
            level: "Intermediate",
            description: "Take your skills to the next level. Focus on complex styles, shading techniques, and color theory.",
            modules: [
                "Advanced Shading Techniques",
                "Color Theory & Mixing",
                "Realism & Portraiture",
                "Custom Design Creation",
                "Client Consultation"
            ]
        },
        {
            title: "Master Class",
            duration: "12 Months",
            level: "Advanced",
            description: "A comprehensive mentorship program for those ready to become professional studio artists. Includes business management.",
            modules: [
                "Portfolio Development",
                "Studio Management",
                "Brand Building",
                "Guest Spot Preparation",
                "Final Exam & Certification"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-dark-main py-20 relative">
            <div className="container mx-auto px-4">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-heading text-white mb-6">
                        Master the <span className="text-gold">Art of Ink</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-8">
                        Join the world's premier tattoo academy. Learn from award-winning artists, get hands-on experience, and launch your career in the tattoo industry.
                    </p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-block px-8 py-4 bg-gold hover:bg-gold/90 text-dark-main font-bold text-lg rounded-lg transition-all transform hover:scale-105"
                    >
                        Apply Now
                    </button>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {[
                        { icon: BookOpen, title: "Comprehensive Curriculum", desc: "Structured learning path from basics to mastery." },
                        { icon: PenTool, title: "Hands-on Practice", desc: "Real skin practice under expert supervision." },
                        { icon: Users, title: "Expert Mentorship", desc: "Learn directly from industry veterans." },
                        { icon: Award, title: "Global Certification", desc: "Recognized certification upon course completion." }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-secondary p-6 rounded-lg border border-gray-800 hover:border-gold transition-colors text-center"
                        >
                            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <feature.icon className="w-8 h-8 text-gold" />
                            </div>
                            <h3 className="text-xl font-heading text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Courses Section */}
                <div className="mb-20">
                    <h2 className="text-4xl font-heading text-white text-center mb-12">Our Courses</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {courses.map((course, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-dark-secondary rounded-xl overflow-hidden border border-gray-800 hover:border-gold/50 transition-all group"
                            >
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-heading text-white mb-1">{course.title}</h3>
                                            <span className="text-gold text-sm font-semibold">{course.level}</span>
                                        </div>
                                        <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10">
                                            {course.duration}
                                        </span>
                                    </div>

                                    <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                        {course.description}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        {course.modules.map((module, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                                                <span>{module}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button className="w-full py-3 border border-gold text-gold hover:bg-gold hover:text-dark-main font-bold rounded-lg transition-all">
                                        View Syllabus
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Stats Section */}
                <div className="bg-dark-secondary rounded-2xl p-12 border border-gray-800 text-center">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "500+", label: "Graduates" },
                            { number: "98%", label: "Placement Rate" },
                            { number: "15+", label: "Expert Mentors" },
                            { number: "4", label: "Global Campuses" }
                        ].map((stat, index) => (
                            <div key={index}>
                                <div className="text-4xl md:text-5xl font-heading text-gold mb-2">{stat.number}</div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Application Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-dark-secondary w-full max-w-md rounded-xl border border-gray-800 shadow-2xl overflow-hidden"
                        >
                            <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                                <h3 className="text-2xl font-heading text-white">Apply for Academy</h3>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6">
                                {isSubmitted ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle className="w-8 h-8 text-green-500" />
                                        </div>
                                        <h4 className="text-xl font-heading text-white mb-2">Application Received!</h4>
                                        <p className="text-gray-400">We'll be in touch shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-1">Contact Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
                                                placeholder="Enter your email address"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-gold hover:bg-gold/90 text-dark-main font-bold py-3 rounded-lg transition-all mt-4"
                                        >
                                            Submit Application
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Academy;
