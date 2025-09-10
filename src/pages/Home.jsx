import React from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <CategoryGrid />
      
      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-4">
              Featured Cricket Balls
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our premium collection of cricket balls for all types of matches
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Featured Product Cards - Static for now */}
            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/assets/placeholder.svg"
                  alt="DRS Professional Cricket Bat"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-drs-red text-white rounded-full">
                    Cricket Balls
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors">
                  DRS Red Leather Cricket Ball
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Premium red leather cricket ball for professional matches and practice.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-drs-red">₹450</span>
                  <button className="bg-drs-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-drs-red-light transition-colors">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/assets/placeholder.svg"
                  alt="DRS Match Football"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-drs-red text-white rounded-full">
                    Cricket Balls
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors">
                  DRS White Leather Cricket Ball
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Premium white leather cricket ball for day-night matches.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-drs-red">₹480</span>
                  <button className="bg-drs-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-drs-red-light transition-colors">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/assets/placeholder.svg"
                  alt="DRS Basketball"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-drs-red text-white rounded-full">
                    Cricket Balls
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors">
                  DRS Pink Leather Cricket Ball
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Premium pink leather cricket ball for day-night test matches.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-drs-red">₹520</span>
                  <button className="bg-drs-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-drs-red-light transition-colors">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/assets/placeholder.svg"
                  alt="DRS Sports Kit"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-drs-red text-white rounded-full">
                    Cricket Balls
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors">
                  DRS White Cock Cricket Ball
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Premium white cock cricket ball for professional tournaments.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-drs-red">₹550</span>
                  <button className="bg-drs-red text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-drs-red-light transition-colors">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a href="/shop" className="btn-primary text-lg px-8 py-4">
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-4">
              Why Choose DRS Sports Global?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the highest quality sports equipment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                All our products are made with the finest materials and craftsmanship
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable shipping to get your gear when you need it
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Expert Support</h3>
              <p className="text-gray-600">
                Our team of sports experts is here to help you choose the right gear
              </p>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;
