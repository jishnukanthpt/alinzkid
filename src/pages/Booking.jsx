import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { MapPin, Ruler, FileText, User, CheckCircle } from 'lucide-react';
import { cities } from '../data/data';

const Booking = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        city: null,
        size: 5,
        idea: '',
        referenceImage: null,
        name: '',
        email: '',
        phone: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm();

    const totalSteps = 4;

    const steps = [
        { number: 1, title: 'Select City', icon: MapPin },
        { number: 2, title: 'Tattoo Size', icon: Ruler },
        { number: 3, title: 'Your Idea', icon: FileText },
        { number: 4, title: 'Contact Info', icon: User },
    ];

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleCitySelect = (city) => {
        setFormData({ ...formData, city });
        handleNext();
    };

    const handleSizeChange = (e) => {
        setFormData({ ...formData, size: parseInt(e.target.value) });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, referenceImage: file });
        }
    };

    const onSubmit = (data) => {
        setFormData({ ...formData, ...data });
        setIsSubmitted(true);
    };

    const getSizeLabel = (size) => {
        if (size <= 3) return 'Small (2-4 inches)';
        if (size <= 6) return 'Medium (4-8 inches)';
        if (size <= 8) return 'Large (8-12 inches)';
        return 'Extra Large (12+ inches)';
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-dark-main flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center max-w-2xl"
                >
                    <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12 text-gold" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-heading text-white mb-4">
                        Booking Submitted!
                    </h1>
                    <p className="text-gray-400 text-lg mb-8">
                        Thank you for choosing GODNA Tattoo. Our team will review your request and contact you within 24 hours to schedule your consultation.
                    </p>
                    <div className="bg-dark-secondary rounded-lg p-6 text-left">
                        <h3 className="text-xl font-heading text-white mb-4">Your Details:</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li><span className="text-gold">City:</span> {formData.city?.name}</li>
                            <li><span className="text-gold">Size:</span> {getSizeLabel(formData.size)}</li>
                            <li><span className="text-gold">Name:</span> {formData.name}</li>
                            <li><span className="text-gold">Email:</span> {formData.email}</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-main py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-heading text-white mb-4">
                        Book Your Consultation
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Let's bring your vision to life. Complete the steps below to get started.
                    </p>
                </motion.div>

                {/* Progress Bar */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-4">
                        {steps.map((step) => (
                            <div key={step.number} className="flex flex-col items-center flex-1">
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${currentStep >= step.number
                                        ? 'bg-gold text-dark-main'
                                        : 'bg-dark-secondary text-gray-500'
                                        }`}
                                >
                                    <step.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs text-gray-400 text-center hidden md:block">
                                    {step.title}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="relative h-2 bg-dark-secondary rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="absolute h-full bg-gold"
                        />
                    </div>
                    <p className="text-center text-gray-400 text-sm mt-2">
                        Step {currentStep} of {totalSteps}
                    </p>
                </div>

                {/* Form Steps */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="bg-dark-secondary rounded-lg p-8"
                    >
                        {/* Step 1: Select City */}
                        {currentStep === 1 && (
                            <div>
                                <h2 className="text-2xl font-heading text-white mb-6">
                                    Choose Your Location
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {cities.map((city) => (
                                        <motion.div
                                            key={city.id}
                                            whileHover={{ scale: 1.02 }}
                                            onClick={() => handleCitySelect(city)}
                                            className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${formData.city?.id === city.id
                                                ? 'border-gold'
                                                : 'border-transparent hover:border-gray-700'
                                                }`}
                                        >
                                            <div className="relative h-40">
                                                <img
                                                    src={city.image}
                                                    alt={city.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
                                                    <h3 className="text-2xl font-heading text-white mb-2">
                                                        {city.name}
                                                    </h3>
                                                    <p className="text-gray-300 text-sm px-4 text-center">
                                                        {city.address}
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Select Size */}
                        {currentStep === 2 && (
                            <div>
                                <h2 className="text-2xl font-heading text-white mb-6">
                                    Tattoo Size
                                </h2>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-400 mb-4">
                                            Select approximate size:
                                        </label>
                                        <input
                                            type="range"
                                            min="1"
                                            max="10"
                                            value={formData.size}
                                            onChange={handleSizeChange}
                                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-gold"
                                        />
                                    </div>
                                    <div className="bg-dark-main rounded-lg p-6 text-center">
                                        <p className="text-3xl font-heading text-gold mb-2">
                                            {getSizeLabel(formData.size)}
                                        </p>
                                        <p className="text-gray-400 text-sm">
                                            This is an estimate. Final size will be discussed during consultation.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <button
                                        onClick={handlePrev}
                                        className="flex-1 px-6 py-3 bg-dark-main text-gray-300 rounded-lg hover:bg-gray-900 transition-colors"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="flex-1 px-6 py-3 bg-gold text-dark-main font-bold rounded-lg hover:bg-gold/90 transition-colors"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Describe Idea */}
                        {currentStep === 3 && (
                            <div>
                                <h2 className="text-2xl font-heading text-white mb-6">
                                    Tell Us Your Idea
                                </h2>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-400 mb-2">
                                            Describe your tattoo idea:
                                        </label>
                                        <textarea
                                            value={formData.idea}
                                            onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
                                            rows="6"
                                            placeholder="Share your vision, inspiration, or story behind the tattoo..."
                                            className="w-full px-4 py-3 bg-dark-main text-white rounded-lg border border-gray-700 focus:border-gold focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 mb-2">
                                            Upload Reference Image (Optional):
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="w-full px-4 py-3 bg-dark-main text-gray-300 rounded-lg border border-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gold file:text-dark-main file:font-semibold hover:file:bg-gold/90"
                                        />
                                        {formData.referenceImage && (
                                            <p className="text-green-500 text-sm mt-2">
                                                ✓ Image uploaded: {formData.referenceImage.name}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <button
                                        onClick={handlePrev}
                                        className="flex-1 px-6 py-3 bg-dark-main text-gray-300 rounded-lg hover:bg-gray-900 transition-colors"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="flex-1 px-6 py-3 bg-gold text-dark-main font-bold rounded-lg hover:bg-gold/90 transition-colors"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Contact Info */}
                        {currentStep === 4 && (
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <h2 className="text-2xl font-heading text-white mb-6">
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-gray-400 mb-2">Full Name *</label>
                                        <input
                                            {...register('name', { required: 'Name is required' })}
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-4 py-3 bg-dark-main text-white rounded-lg border border-gray-700 focus:border-gold focus:outline-none"
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 mb-2">Email *</label>
                                        <input
                                            {...register('email', {
                                                required: 'Email is required',
                                                pattern: {
                                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                    message: 'Invalid email address',
                                                },
                                            })}
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-3 bg-dark-main text-white rounded-lg border border-gray-700 focus:border-gold focus:outline-none"
                                        />
                                        {errors.email && (
                                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-gray-400 mb-2">Phone *</label>
                                        <input
                                            {...register('phone', { required: 'Phone is required' })}
                                            type="tel"
                                            placeholder="(555) 123-4567"
                                            className="w-full px-4 py-3 bg-dark-main text-white rounded-lg border border-gray-700 focus:border-gold focus:outline-none"
                                        />
                                        {errors.phone && (
                                            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <button
                                        type="button"
                                        onClick={handlePrev}
                                        className="flex-1 px-6 py-3 bg-dark-main text-gray-300 rounded-lg hover:bg-gray-900 transition-colors"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-6 py-3 bg-gold text-dark-main font-bold rounded-lg hover:bg-gold/90 transition-colors"
                                    >
                                        Submit Booking
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Booking;
