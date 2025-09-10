import React from 'react';

const Refund = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-drs-gray mb-8">Refund & Cancellation Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: January 1, 2024</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-drs-gray mb-4">1. Return Policy</h2>
          <p className="text-gray-600 mb-6">
            We offer a 30-day return policy for most items. Items must be in original condition 
            with all tags attached and in the original packaging. Custom or personalized items 
            may not be eligible for return.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">2. Return Process</h2>
          <p className="text-gray-600 mb-6">
            To initiate a return, please contact our customer service team within 30 days of 
            delivery. We will provide you with a return authorization number and instructions 
            for returning the item.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">3. Refund Processing</h2>
          <p className="text-gray-600 mb-6">
            Once we receive and inspect your returned item, we will process your refund within 
            5-7 business days. Refunds will be issued to the original payment method used for 
            the purchase.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">4. Shipping Costs</h2>
          <p className="text-gray-600 mb-6">
            Return shipping costs are the responsibility of the customer unless the return is 
            due to our error or a defective product. We will provide a prepaid return label 
            for defective items.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">5. Order Cancellation</h2>
          <p className="text-gray-600 mb-6">
            Orders can be cancelled within 24 hours of placement if they have not yet been 
            processed for shipment. Once an order has been shipped, it cannot be cancelled 
            and must be returned following our return policy.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">6. Exchanges</h2>
          <p className="text-gray-600 mb-6">
            We offer exchanges for items in different sizes or colors, subject to availability. 
            Exchange requests must be made within 30 days of delivery and items must be in 
            original condition.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">7. Damaged or Defective Items</h2>
          <p className="text-gray-600 mb-6">
            If you receive a damaged or defective item, please contact us immediately with 
            photos of the damage. We will arrange for a replacement or full refund at no 
            cost to you.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">8. Contact Us</h2>
          <p className="text-gray-600 mb-6">
            For questions about returns, refunds, or cancellations, please contact us at 
            returns@drssportsglobal.com or call us at +1 (234) 567-890.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Refund;
