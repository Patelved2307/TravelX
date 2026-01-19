import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Shield,
  Heart,
  Car,
  Home,
  Clock,
  Users,
  Star,
  ArrowRight,
  Sparkles,
  Globe,
  Camera,
  Compass,
  CheckCircle,
  Phone,
  Mail,
  Award,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Play,
  Calendar,
  TrendingUp,
  Target
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface HomePageProps {
  navigateTo: (page: string, packageId?: string) => void;
  user: User | null;
}

export function HomePage({ navigateTo, user }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Shield,
      title: '24/7 Safety Support',
      description: 'Travel agent connected to your group leader for complete safety throughout your journey.',
      highlight: 'Always Protected'
    },
    {
      icon: Heart,
      title: 'Medical Facilities',
      description: 'Professional medical support and facilities available for all your health needs.',
      highlight: 'Health First'
    },
    {
      icon: Car,
      title: 'Transportation',
      description: 'Complete transportation arrangements from start to finish of your trip.',
      highlight: 'Seamless Travel'
    },
    {
      icon: Home,
      title: 'Accommodation',
      description: 'Comfortable accommodation options arranged according to your preferences.',
      highlight: 'Comfort Guaranteed'
    },
    {
      icon: Clock,
      title: 'AI-Generated Itineraries',
      description: 'Smart day-to-day itineraries created by AI for the perfect travel experience.',
      highlight: 'Smart Planning'
    },
    {
      icon: Users,
      title: 'Group Travel Support',
      description: 'Specialized support for groups of all sizes including families and organizations.',
      highlight: 'Group Friendly'
    }
  ];

  const popularPackages = [
    {
      id: '1',
      name: 'Himalayan Adventure',
      location: 'Nepal & Ladakh',
      duration: '10 Days',
      price: '₹45,000',
      originalPrice: '₹55,000',
      image: 'https://images.unsplash.com/photo-1630694676528-bdbcfdbf655f?w=400&h=300&fit=crop',
      rating: 4.8,
      type: 'Adventure',
      reviews: 156,
      highlights: ['Mountain Trekking', 'Scenic Views', 'Cultural Experience']
    },
    {
      id: '2',
      name: 'Backwater Bliss',
      location: 'Kerala & Goa',
      duration: '8 Days',
      price: '₹28,000',
      originalPrice: '₹35,000',
      image: 'https://images.unsplash.com/photo-1588068747940-76c095269f83?w=400&h=300&fit=crop',
      rating: 4.9,
      type: 'Nature',
      reviews: 203,
      highlights: ['Houseboat Stay', 'Beach Relaxation', 'Ayurveda Spa']
    },
    {
      id: '3',
      name: 'Royal Rajasthan',
      location: 'Rajasthan Heritage Circuit',
      duration: '12 Days',
      price: '₹38,000',
      originalPrice: '₹48,000',
      image: 'https://images.unsplash.com/photo-1633702737965-580d5ce00c94?w=400&h=300&fit=crop',
      rating: 4.7,
      type: 'Heritage',
      reviews: 134,
      highlights: ['Palace Tours', 'Desert Safari', 'Cultural Shows']
    }
  ];

  const heroImages = [
    'https://www.holidify.com/images/bgImages/ROME.jpg',
    'https://www.moxeemarketing.com/wp-content/uploads/2023/08/Long-boat-and-rocks-on-railay-beach-in-Krabi-Thailand.jpg',
    'https://media.cnn.com/api/v1/images/stellar/prod/190905140302-02-europe-beautiful-places.jpg?q=w_5000,h_2812,x_0,y_0,c_fill/h_447',
    'https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2023/12/20140736/Athirapally-Waterfall.jpg',
    'https://images.unsplash.com/photo-1433838552652-f9a46b332c40?w=1200&h=800&fit=crop&crop=center'
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      text: 'TravelX made our family trip to Kerala absolutely magical. The AI itinerary was perfect!',
      rating: 5,
      trip: 'Kerala Backwaters'
    },
    {
      name: 'Raj Patel',
      location: 'Delhi',
      text: 'Best travel experience ever! The 24/7 support gave us complete peace of mind.',
      rating: 5,
      trip: 'Himalayan Trek'
    },
    {
      name: 'Anjali Gupta',
      location: 'Bangalore',
      text: 'Professional service and amazing destinations. Highly recommend TravelX!',
      rating: 5,
      trip: 'Rajasthan Heritage'
    }
  ];

  const ongoingTrips = [
    {
      id: '1',
      destination: 'Manali Adventure',
      traveler: 'John & Family',
      progress: 65,
      currentLocation: 'Solang Valley',
      daysLeft: 3,
      status: 'active'
    },
    {
      id: '2',
      destination: 'Kerala Backwaters',
      traveler: 'Sarah\'s Group',
      progress: 40,
      currentLocation: 'Alleppey',
      daysLeft: 5,
      status: 'active'
    }
  ];

  const transportPartners = [
    { name: 'Uber', logo: 'https://logos-world.net/wp-content/uploads/2020/05/Uber-Logo.png' },
    { name: 'Ola', logo: 'https://logos-world.net/wp-content/uploads/2020/05/Ola-Logo.png' },
    { name: 'Rapido', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Rapido_logo.png' },
    { name: 'FlixBus', logo: 'https://logos-world.net/wp-content/uploads/2021/02/FlixBus-Logo.png' },
    { name: 'RedBus', logo: 'https://logos-world.net/wp-content/uploads/2020/06/redBus-Logo.png' },
    { name: 'AbhiBus', logo: 'https://play-lh.googleusercontent.com/fSs0XO5D95hUk_9U5PJ4yWtpUW2VLzrm3PrvzgKhXhw8mSCKKOz3AKDa6zE6sLCMYg' }
  ];

  const accommodationPartners = [
    { name: 'Marriott', logo: 'https://logos-world.net/wp-content/uploads/2020/06/Marriott-Logo.png' },
    { name: 'Hilton', logo: 'https://logos-world.net/wp-content/uploads/2020/06/Hilton-Logo.png' },
    { name: 'Taj', logo: 'https://logos-world.net/wp-content/uploads/2021/02/Taj-Hotels-Logo.png' },
    { name: 'OYO', logo: 'https://logos-world.net/wp-content/uploads/2020/06/OYO-Logo.png' }
  ];

  // Auto-slide for hero section
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background with overlay */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-30 bg-white hover:bg-gray-100 rounded-full p-2 md:p-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-110 shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 md:w-7 md:h-7 text-gray-700" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-30 bg-white hover:bg-gray-100 rounded-full p-2 md:p-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-110 shadow-lg"
        >
          <ChevronRight className="w-5 h-5 md:w-7 md:h-7 text-gray-700" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-white scale-125'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full py-20">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-600 text-white rounded-full px-4 md:px-6 py-2 md:py-3 mb-6 md:mb-8">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
              <span className="text-xs md:text-sm font-medium">AI-Powered Travel Planning</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight">
              Your Perfect Journey
              <br />
              <span className="text-blue-300">
                Starts Here
              </span>
            </h1>

            {/* Quote */}
            <div className="bg-white bg-opacity-95 rounded-2xl p-6 md:p-8 mb-8 md:mb-12 max-w-3xl mx-auto shadow-lg">
              <p className="text-lg md:text-xl text-gray-700 font-light italic leading-relaxed">
                "Adventure is not outside man; it is within. The real voyage of discovery consists not in seeking new landscapes, but in having new eyes."
              </p>
              <div className="mt-4 text-blue-600 text-sm md:text-base font-medium">
                — Marcel Proust
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-12 md:mb-16">
              <button
                onClick={() => navigateTo('packages')}
                className="group bg-blue-600 hover:bg-blue-700 text-white px-6 md:px-10 py-3 md:py-5 rounded-full flex items-center justify-center gap-2 md:gap-3 text-base md:text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Globe className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
                Browse Packages
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigateTo('plan-trip')}
                className="group border-2 border-white text-white hover:bg-white hover:text-blue-600 px-6 md:px-10 py-3 md:py-5 rounded-full flex items-center justify-center gap-2 md:gap-3 text-base md:text-lg font-semibold transition-all duration-300"
              >
                <Compass className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-45 transition-transform" />
                Plan Custom Trip
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              {[
                { icon: Shield, title: '24/7 Safety', subtitle: 'Complete Protection' },
                { icon: Heart, title: 'Medical Support', subtitle: 'Healthcare Available' },
                { icon: Star, title: '4.8+ Rating', subtitle: 'Trusted by Thousands' }
              ].map((item, index) => (
                <div key={index} className="text-center group p-4 md:p-6 rounded-xl bg-white bg-opacity-95 backdrop-blur-md transition-all duration-300 hover:bg-opacity-100 hover:scale-105 shadow-lg">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <item.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm md:text-base">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BODY SECTIONS */}
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4" />
              <span className="text-sm font-medium">Why Choose TravelX</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Complete Travel Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From planning to execution, we handle every aspect of your journey with cutting-edge technology and personalized care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div className="mb-3">
                  <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
                    {feature.highlight}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages Section */}
      <section id="packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-600 rounded-full px-4 py-2 mb-6">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Most Popular</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Travel Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our handpicked destinations that offer unforgettable experiences at unbeatable prices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {popularPackages.map((pkg) => (
              <div key={pkg.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="relative overflow-hidden">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {pkg.type}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white rounded-lg p-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold">{pkg.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{pkg.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{pkg.duration}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{pkg.price}</div>
                      <div className="text-sm text-gray-500 line-through">{pkg.originalPrice}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.highlights.map((highlight, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{pkg.reviews} reviews</span>
                    </div>
                    <button
                      onClick={() => navigateTo('package-details', pkg.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                    >
                      View Details 
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigateTo('packages')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              View All Packages
              
            </button>
          </div>
        </div>
      </section>

      {/* Plan Your Trip Section */}
      <section id="plan" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 rounded-full px-4 py-2 mb-6">
              <Target className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Powered</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Plan Your Custom Trip</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Let our AI create the perfect itinerary tailored to your preferences, budget, and travel style.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Tell Us Your Preferences</h3>
                  <p className="text-gray-600">Share your destination, budget, travel dates, and interests with our smart planning system.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">AI Creates Your Itinerary</h3>
                  <p className="text-gray-600">Our advanced AI analyzes your preferences and creates a personalized day-by-day travel plan.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Book & Travel with Confidence</h3>
                  <p className="text-gray-600">Review, customize, and book your perfect trip with our comprehensive support system.</p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => navigateTo('plan-trip')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3"
                >
                  <Compass className="w-6 h-6" />
                  Start Planning Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded-full w-2/3"></div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded-full w-4/5"></div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-2xl p-6 border-2 border-dashed border-blue-200">
                    <div className="flex items-center gap-3 mb-4">
                      <Sparkles className="w-6 h-6 text-blue-600 animate-pulse" />
                      <span className="text-blue-600 font-semibold">AI Generated Itinerary</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                        <div className="h-3 bg-blue-200 rounded-full flex-1"></div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                        <div className="h-3 bg-blue-200 rounded-full flex-1"></div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                        <div className="h-3 bg-blue-200 rounded-full flex-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Trip Progress Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 rounded-full px-4 py-2 mb-6">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Live Updates</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Track Your Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay connected with real-time updates from your ongoing trips and see how other travelers are enjoying their adventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ongoingTrips.map((trip) => (
              <div key={trip.id} className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{trip.destination}</h3>
                    <p className="text-gray-600 mb-2">{trip.traveler}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span>Currently in {trip.currentLocation}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Active
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Trip Progress</span>
                    <span className="text-sm font-bold text-blue-600">{trip.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${trip.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {trip.daysLeft} days remaining
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigateTo('dashboard')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto"
            >
              <Calendar className="w-6 h-6" />
              View All Trips
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-600 rounded-full px-4 py-2 mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">Customer Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Our Travelers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Hear from thousands of satisfied travelers who chose TravelX for their dream vacations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.location}</p>
                      <p className="text-blue-600 text-sm mt-1">{testimonial.trip}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Trusted by Thousands</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join the growing community of satisfied travelers who have chosen TravelX for their adventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="w-20 h-20 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-5xl font-bold mb-4">10,000+</h3>
              <p className="text-xl text-blue-100">Happy Travelers</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-10 h-10 text-white fill-current" />
              </div>
              <h3 className="text-5xl font-bold mb-4">4.8★</h3>
              <p className="text-xl text-blue-100">Average Rating</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-5xl font-bold mb-4">150+</h3>
              <p className="text-xl text-blue-100">Destinations</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-5xl font-bold mb-4">24/7</h3>
              <p className="text-xl text-blue-100">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 rounded-full px-4 py-2 mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">Trusted Partners</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Trusted Partners</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We collaborate with the best in the industry to provide you with exceptional service and experiences.
            </p>
          </div>

          {/* Transportation Partners */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Transportation Partners</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {transportPartners.map((partner, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 group">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                      <Car className="w-8 h-8 text-blue-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{partner.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accommodation Partners */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Accommodation Partners</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {accommodationPartners.map((partner, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 group">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                      <Home className="w-8 h-8 text-blue-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{partner.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-blue-50 rounded-3xl h-150  border border-blue-100">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Join thousands of satisfied travelers who have chosen TravelX for their adventures.
              Experience the perfect blend of technology and human care.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              {!user && (
                <button
                  onClick={() => navigateTo('auth')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <Users className="w-6 h-6" />
                  Get Started Today
                  <ArrowRight className="w-6 h-6" />
                </button>
              )}
              <button
                onClick={() => navigateTo('plan-trip')}
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 text-lg font-semibold transition-all duration-300"
              >
                <Compass className="w-6 h-6" />
                Plan Custom Trip
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-gray-700 font-medium">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-gray-700 font-medium">24/7 Support</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-gray-700 font-medium">Instant Booking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-900 text-white">
        {/* Main Footer */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

              {/* Quick Links */}
              <div>
                <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                <div className="space-y-4">
                  <a href="#home" className="block text-gray-400 hover:text-white transition-colors">Home</a>
                  <a href="#packages" className="block text-gray-400 hover:text-white transition-colors">Packages</a>
                  <a href="#plan" className="block text-gray-400 hover:text-white transition-colors">Plan Trip</a>
                  <button onClick={() => navigateTo('about')} className="block text-gray-400 hover:text-white transition-colors text-left">About Us</button>
                  <button onClick={() => navigateTo('contact')} className="block text-gray-400 hover:text-white transition-colors text-left">Contact</button>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">24/7 Support</p>
                      <a href="tel:+919876543210" className="text-gray-400 hover:text-white transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Email Support</p>
                      <a href="mailto:support@travelx.com" className="text-gray-400 hover:text-white transition-colors">
                        support@travelx.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Office</p>
                      <p className="text-gray-400">Mumbai, Maharashtra, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-gray-400 text-sm">
                © 2024 TravelX. All rights reserved.
              </div>
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}