/**
 * Booking Page
 * Multi-step booking wizard with service selection, calendar, time slots, and confirmation
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';

interface BookingFormData {
  service: string;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
}

const Booking = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<Partial<BookingFormData>>({});
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>();

  // Services with pricing
  const services = [
    {
      id: 'emergency',
      title: 'Emergency Repair',
      price: '$150+',
      icon: '🚨',
      description: '24/7 emergency service with immediate response',
      duration: '1-2 hours',
    },
    {
      id: 'drain',
      title: 'Drain Cleaning',
      price: '$120+',
      icon: '🚿',
      description: 'Professional drain cleaning and clearing',
      duration: '1 hour',
    },
    {
      id: 'leak',
      title: 'Leak Detection',
      price: '$180+',
      icon: '💧',
      description: 'Advanced leak detection and repair',
      duration: '2-3 hours',
    },
    {
      id: 'installation',
      title: 'Fixture Installation',
      price: '$200+',
      icon: '🔧',
      description: 'Professional fixture and appliance installation',
      duration: '2-4 hours',
    },
    {
      id: 'heater',
      title: 'Water Heater Service',
      price: '$95+',
      icon: '🔥',
      description: 'Water heater repair and maintenance',
      duration: '1-2 hours',
    },
    {
      id: 'inspection',
      title: 'Plumbing Inspection',
      price: '$95',
      icon: '🔍',
      description: 'Comprehensive plumbing system inspection',
      duration: '1 hour',
    },
  ];

  // Generate calendar days
  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();

    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  // Time slots
  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
    '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM',
  ];

  const handleServiceSelect = (serviceId: string) => {
    setBookingData({ ...bookingData, service: serviceId });
    setCurrentStep(2);
  };

  const handleDateSelect = (date: Date) => {
    const formattedDate = date.toLocaleDateString();
    setSelectedDate(formattedDate);
    setBookingData({ ...bookingData, date: formattedDate });
  };

  const handleTimeSelect = (time: string) => {
    setBookingData({ ...bookingData, timeSlot: time });
    setCurrentStep(3);
  };

  const onSubmit = (data: BookingFormData) => {
    const finalData = { ...bookingData, ...data };
    console.log('Booking submitted:', finalData);
    setIsSubmitted(true);
  };

  const selectedService = services.find(s => s.id === bookingData.service);

  // Calculate estimated price
  const getEstimatedPrice = () => {
    if (!selectedService) return '$0';
    return selectedService.price;
  };

  if (isSubmitted) {
    return (
      <div className="booking-page pt-24 min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-800">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-2xl text-center"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-4">Booking Confirmed!</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Your appointment has been scheduled successfully.
          </p>

          <div className="bg-neutral-50 rounded-xl p-6 mb-8 text-left">
            <h3 className="font-bold text-lg mb-4">Booking Details:</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-neutral-600">Service:</span>
                <span className="font-semibold">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Date:</span>
                <span className="font-semibold">{bookingData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Time:</span>
                <span className="font-semibold">{bookingData.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Estimated Duration:</span>
                <span className="font-semibold">{selectedService?.duration}</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-3">
                <span className="text-neutral-600 font-bold">Estimated Price:</span>
                <span className="font-bold text-primary-600 text-xl">{getEstimatedPrice()}</span>
              </div>
            </div>
          </div>

          <div className="bg-accent-50 border border-accent-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-accent-900">
              📧 A confirmation email has been sent to your inbox with all the details.
              We'll call you 30 minutes before the appointment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.print()}
              className="btn-outline cursor-hover"
            >
              Print Confirmation
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="btn-primary cursor-hover"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="booking-page pt-24 min-h-screen bg-neutral-50">
      {/* Progress Bar */}
      <div className="sticky top-24 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    currentStep >= step
                      ? 'bg-primary-600 text-white scale-110'
                      : 'bg-neutral-200 text-neutral-500'
                  }`}
                >
                  {step}
                </div>
                {step < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      currentStep > step ? 'bg-primary-600' : 'bg-neutral-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={currentStep >= 1 ? 'text-primary-600 font-semibold' : 'text-neutral-500'}>
              Service
            </span>
            <span className={currentStep >= 2 ? 'text-primary-600 font-semibold' : 'text-neutral-500'}>
              Date & Time
            </span>
            <span className={currentStep >= 3 ? 'text-primary-600 font-semibold' : 'text-neutral-500'}>
              Your Info
            </span>
            <span className={currentStep >= 4 ? 'text-primary-600 font-semibold' : 'text-neutral-500'}>
              Review
            </span>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <AnimatePresence mode="wait">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl font-bold mb-4 text-center">Select a Service</h2>
              <p className="text-xl text-neutral-600 mb-12 text-center">
                Choose the plumbing service you need
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all text-left cursor-hover border-2 border-transparent hover:border-primary-600"
                  >
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-600 mb-4">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">{service.price}</span>
                      <span className="text-sm text-neutral-500">⏱ {service.duration}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Date & Time Selection */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setCurrentStep(1)}
                className="mb-6 flex items-center text-primary-600 font-semibold cursor-hover"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Services
              </button>

              <h2 className="text-4xl font-bold mb-4">Select Date & Time</h2>
              <p className="text-xl text-neutral-600 mb-8">
                Choose your preferred appointment slot
              </p>

              {/* Calendar */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h3 className="text-2xl font-bold mb-6">Available Dates</h3>
                <div className="grid grid-cols-7 gap-4">
                  {calendarDays.map((date, index) => {
                    const isSelected = selectedDate === date.toLocaleDateString();
                    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = date.getDate();
                    const month = date.toLocaleDateString('en-US', { month: 'short' });

                    return (
                      <button
                        key={index}
                        onClick={() => handleDateSelect(date)}
                        className={`p-4 rounded-xl text-center transition-all cursor-hover ${
                          isSelected
                            ? 'bg-primary-600 text-white scale-110 shadow-lg'
                            : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700'
                        }`}
                      >
                        <div className="text-xs mb-1">{dayName}</div>
                        <div className="text-2xl font-bold">{dayNum}</div>
                        <div className="text-xs">{month}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h3 className="text-2xl font-bold mb-6">Available Time Slots</h3>
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => handleTimeSelect(time)}
                        className="p-4 bg-neutral-50 hover:bg-primary-600 hover:text-white rounded-lg font-semibold transition-all cursor-hover"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 3: Customer Information */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setCurrentStep(2)}
                className="mb-6 flex items-center text-primary-600 font-semibold cursor-hover"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Date & Time
              </button>

              <h2 className="text-4xl font-bold mb-4">Your Information</h2>
              <p className="text-xl text-neutral-600 mb-8">
                Please provide your contact details
              </p>

              <form
                onSubmit={handleSubmit((data) => {
                  setBookingData({ ...bookingData, ...data });
                  setCurrentStep(4);
                })}
                className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      type="text"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="John Smith"
                    />
                    {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                    <input
                      {...register('phone', { required: 'Phone is required' })}
                      type="tel"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="(123) 456-7890"
                    />
                    {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address *</label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' },
                    })}
                    type="email"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Service Address *</label>
                  <input
                    {...register('address', { required: 'Address is required' })}
                    type="text"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                    placeholder="123 Main Street, City, State ZIP"
                  />
                  {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Additional Notes (Optional)</label>
                  <textarea
                    {...register('notes')}
                    rows={4}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent resize-none"
                    placeholder="Any specific details we should know about..."
                  />
                </div>

                <button type="submit" className="w-full btn-primary text-lg cursor-hover">
                  Continue to Review
                </button>
              </form>
            </motion.div>
          )}

          {/* Step 4: Review & Confirm */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setCurrentStep(3)}
                className="mb-6 flex items-center text-primary-600 font-semibold cursor-hover"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Information
              </button>

              <h2 className="text-4xl font-bold mb-4">Review Your Booking</h2>
              <p className="text-xl text-neutral-600 mb-8">
                Please review your appointment details before confirming
              </p>

              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Service Details */}
                  <div>
                    <h3 className="text-xl font-bold mb-4">Service Details</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-neutral-600">Service</p>
                        <p className="font-semibold">{selectedService?.title}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Date</p>
                        <p className="font-semibold">{bookingData.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Time</p>
                        <p className="font-semibold">{bookingData.timeSlot}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Duration</p>
                        <p className="font-semibold">{selectedService?.duration}</p>
                      </div>
                    </div>
                  </div>

                  {/* Customer Details */}
                  <div>
                    <h3 className="text-xl font-bold mb-4">Your Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-neutral-600">Name</p>
                        <p className="font-semibold">{bookingData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Email</p>
                        <p className="font-semibold">{bookingData.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Phone</p>
                        <p className="font-semibold">{bookingData.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Address</p>
                        <p className="font-semibold">{bookingData.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="border-t border-neutral-200 pt-6 mb-8">
                  <div className="flex items-center justify-between text-2xl font-bold">
                    <span>Estimated Price:</span>
                    <span className="text-primary-600">{getEstimatedPrice()}</span>
                  </div>
                  <p className="text-sm text-neutral-600 mt-2">
                    Final price will be determined after inspection. No charges apply if you decline service.
                  </p>
                </div>

                {/* Confirm Button */}
                <button
                  onClick={handleSubmit(onSubmit)}
                  className="w-full btn-primary text-lg cursor-hover"
                >
                  Confirm Booking
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
