import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const CategoryGrid = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-drs-gray mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium sports equipment across different categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name}`}
              className="group card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="p-8 text-center">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {category.count} products available
                </p>
                <div className="flex items-center justify-center text-drs-red group-hover:text-drs-red-light transition-colors">
                  <span className="text-sm font-medium">Shop Now</span>
                  <svg 
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
