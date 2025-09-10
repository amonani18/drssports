import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/products';

const Blog = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-drs py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Sports Blog
          </h1>
          <p className="text-xl text-white text-opacity-90 max-w-3xl mx-auto">
            Stay updated with the latest sports news, tips, and product insights
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-gray-50 rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-square">
                <img
                  src="/assets/placeholder.svg"
                  alt="Featured Blog Post"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm font-medium bg-drs-red text-white rounded-full">
                    Featured
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-drs-gray mb-4">
                  The Future of Sports Equipment Technology
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Discover how cutting-edge technology is revolutionizing sports equipment, 
                  from smart sensors to advanced materials that enhance athlete performance 
                  and safety.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-drs-gray">JD</span>
                    </div>
                    <div>
                      <p className="font-medium text-drs-gray">John Davis</p>
                      <p className="text-sm text-gray-500">January 20, 2024</p>
                    </div>
                  </div>
                  <Link 
                    to="/blog/future-sports-technology" 
                    className="text-drs-red hover:text-drs-red-light font-medium flex items-center"
                  >
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-drs-gray mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="card group hover:shadow-xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-drs-gray rounded-full">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-drs-gray mb-3 group-hover:text-drs-red transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${post.id}`}
                    className="text-drs-red hover:text-drs-red-light font-medium flex items-center"
                  >
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-drs-gray mb-8">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Cricket', 'Football', 'Basketball', 'Training Tips'].map((category) => (
              <Link
                key={category}
                to={`/blog?category=${category}`}
                className="bg-gray-50 hover:bg-drs-red hover:text-white p-6 rounded-lg text-center transition-colors group"
              >
                <h3 className="font-semibold group-hover:text-white">{category}</h3>
                <p className="text-sm text-gray-500 group-hover:text-white group-hover:text-opacity-90 mt-1">
                  {Math.floor(Math.random() * 10) + 5} articles
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-drs rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-white text-opacity-90 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest sports news, product updates, and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            />
            <button className="bg-white text-drs-red px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
