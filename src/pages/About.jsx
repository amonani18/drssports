import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-drs py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About DRS Sports Global
          </h1>
          <p className="text-xl text-white text-opacity-90 max-w-3xl mx-auto">
            Empowering cricket players worldwide with premium cricket balls and equipment
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To provide cricket players of all levels with high-quality, reliable cricket balls 
                that enhance their performance and passion for the game. We believe every 
                cricketer deserves access to professional-grade balls that help them conquer 
                every obstacle in their cricket journey.
              </p>
              <p className="text-lg text-gray-600">
                Our commitment extends beyond just selling products - we're dedicated to 
                supporting the sports community and helping athletes achieve their goals 
                through superior equipment and expert guidance.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-drs-gray mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  To become the world's leading cricket ball brand, recognized for 
                  innovation, quality, and unwavering commitment to cricket player success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every product is rigorously tested to meet our high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Athlete Focused</h3>
              <p className="text-gray-600">
                Every decision we make is centered around what's best for athletes and their performance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to bring you the latest in sports technology and design.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-drs rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Passion</h3>
              <p className="text-gray-600">
                Our passion for sports drives us to deliver exceptional products and service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Passionate sports enthusiasts dedicated to serving athletes worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-drs-gray">JD</span>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">John Davis</h3>
              <p className="text-drs-red font-medium mb-2">Founder & CEO</p>
              <p className="text-gray-600">
                Former professional cricket player with 15 years of experience in sports equipment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-drs-gray">SM</span>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Sarah Martinez</h3>
              <p className="text-drs-red font-medium mb-2">Head of Product Development</p>
              <p className="text-gray-600">
                Sports engineer with expertise in developing high-performance athletic equipment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-drs-gray">MR</span>
              </div>
              <h3 className="text-xl font-semibold text-drs-gray mb-2">Mike Rodriguez</h3>
              <p className="text-drs-red font-medium mb-2">Customer Experience Director</p>
              <p className="text-gray-600">
                Former basketball coach dedicated to helping athletes find the perfect gear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-drs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Conquer Every Obstacle?
          </h2>
          <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of athletes who trust DRS Sports Global for their equipment needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/shop" className="bg-white text-drs-red px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Shop Now
            </a>
            <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-drs-red transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
