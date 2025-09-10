import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      image: "/assets/hero-cricket-bg.svg",
      title: "Premium Cricket Balls",
      subtitle: "Professional grade cricket balls for all types of matches",
      cta: "Shop Cricket Balls"
    },
    {
      id: 2,
      image: "/assets/hero-cricket-bg.svg", 
      title: "Red Leather Cricket Balls",
      subtitle: "Traditional red leather balls for test matches and practice",
      cta: "Shop Red Balls"
    },
    {
      id: 3,
      image: "/assets/hero-cricket-bg.svg",
      title: "White & Pink Cricket Balls",
      subtitle: "Day-night match balls and professional tournament balls",
      cta: "Shop White & Pink Balls"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            willChange: 'opacity',
            transform: 'translateZ(0)'
          }}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${slide.image})`,
              backgroundAttachment: 'fixed',
              transform: 'translateZ(0)'
            }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center" style={{ transform: 'translateZ(0)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 
              className="text-4xl md:text-6xl font-bold text-white mb-4 transition-all duration-500 ease-in-out"
              style={{ 
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                transform: 'translateZ(0)'
              }}
            >
              {slides[currentSlide].title}
            </h1>
            <p 
              className="text-xl md:text-2xl text-gray-200 mb-8 transition-all duration-500 ease-in-out"
              style={{ 
                textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                transform: 'translateZ(0)'
              }}
            >
              {slides[currentSlide].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop" 
                className="btn-primary text-center transition-all duration-300 ease-in-out hover:scale-105"
                style={{ transform: 'translateZ(0)' }}
              >
                {slides[currentSlide].cta}
              </Link>
              <Link 
                to="/about" 
                className="btn-secondary text-center transition-all duration-300 ease-in-out hover:scale-105"
                style={{ transform: 'translateZ(0)' }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300 ease-in-out hover:scale-110"
        style={{ transform: 'translateY(-50%) translateZ(0)' }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300 ease-in-out hover:scale-110"
        style={{ transform: 'translateY(-50%) translateZ(0)' }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div 
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2"
        style={{ transform: 'translateX(-50%) translateZ(0)' }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ease-in-out hover:scale-125 ${
              index === currentSlide 
                ? 'bg-white' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            style={{ transform: 'translateZ(0)' }}
          />
        ))}
      </div>

      {/* Tagline Overlay */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <p className="text-2xl md:text-3xl font-bold text-white mb-2">
          Conquer Every Obstacle
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 mx-auto rounded"></div>
      </div>
    </section>
  );
};

export default Hero;
