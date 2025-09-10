import React from 'react';

const Shipping = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-drs-gray mb-8">Shipping & Delivery Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: January 1, 2024</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-drs-gray mb-4">1. Shipping Methods</h2>
          <p className="text-gray-600 mb-6">
            We offer various shipping options including standard ground shipping, expedited 
            shipping, and overnight delivery. Shipping costs are calculated based on the 
            weight and dimensions of your order.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">2. Processing Time</h2>
          <p className="text-gray-600 mb-6">
            Orders are typically processed within 1-2 business days. Processing time may be 
            longer during peak seasons or for custom orders. You will receive a confirmation 
            email once your order has been shipped.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">3. Delivery Timeframes</h2>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <ul className="space-y-2 text-gray-600">
              <li><strong>Standard Shipping:</strong> 5-7 business days</li>
              <li><strong>Expedited Shipping:</strong> 2-3 business days</li>
              <li><strong>Overnight Delivery:</strong> Next business day</li>
              <li><strong>International Shipping:</strong> 7-14 business days</li>
            </ul>
          </div>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">4. Shipping Costs</h2>
          <p className="text-gray-600 mb-6">
            Shipping costs are calculated at checkout based on your location and selected 
            shipping method. We offer free shipping on orders over $100 within the continental 
            United States.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">5. International Shipping</h2>
          <p className="text-gray-600 mb-6">
            We ship to most countries worldwide. International orders may be subject to customs 
            duties and taxes, which are the responsibility of the customer. Delivery times 
            may vary based on customs processing.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">6. Order Tracking</h2>
          <p className="text-gray-600 mb-6">
            Once your order ships, you will receive a tracking number via email. You can track 
            your package using the tracking number on the carrier's website or by logging into 
            your account.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">7. Delivery Issues</h2>
          <p className="text-gray-600 mb-6">
            If you experience any issues with delivery, please contact us immediately. We will 
            work with the shipping carrier to resolve the issue and ensure you receive your 
            order as quickly as possible.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">8. Address Changes</h2>
          <p className="text-gray-600 mb-6">
            Please ensure your shipping address is correct at the time of checkout. Address 
            changes after an order has been processed may result in additional charges or 
            delivery delays.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">9. Contact Us</h2>
          <p className="text-gray-600 mb-6">
            For questions about shipping or delivery, please contact us at 
            shipping@drssportsglobal.com or call us at +1 (234) 567-890.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
