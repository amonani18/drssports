import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = '/assets/placeholder.svg';
            }}
          />
        </div>
        <div className="p-6">
          <div className="mb-2">
            <span className="inline-block px-2 py-1 text-xs font-medium bg-drs-red text-white rounded-full">
              {product.category}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-drs-gray mb-2 group-hover:text-drs-red transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-drs-red">
                  ₹{product.price}
                </span>
                {product.size && (
                  <span className="text-sm text-gray-500">
                    {product.size}
                  </span>
                )}
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                product.stock === 'In Stock' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.stock}
              </span>
            </div>
            <button 
              className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                product.stock === 'In Stock'
                  ? 'bg-drs-red text-white hover:bg-drs-red-light'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              disabled={product.stock !== 'In Stock'}
            >
              {product.stock === 'In Stock' ? 'Enquire Now' : 'Out of Stock'}
            </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
