import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-drs-gray mb-8">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: January 1, 2024</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-drs-gray mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-6">
            We collect information you provide directly to us, such as when you create an account, 
            make a purchase, or contact us for support. This may include your name, email address, 
            phone number, shipping address, and payment information.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-6">
            We use the information we collect to provide, maintain, and improve our services, 
            process transactions, send you technical notices and support messages, and communicate 
            with you about products, services, and promotional offers.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">3. Information Sharing</h2>
          <p className="text-gray-600 mb-6">
            We do not sell, trade, or otherwise transfer your personal information to third parties 
            without your consent, except as described in this policy. We may share your information 
            with trusted third parties who assist us in operating our website and conducting our business.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">4. Data Security</h2>
          <p className="text-gray-600 mb-6">
            We implement appropriate security measures to protect your personal information against 
            unauthorized access, alteration, disclosure, or destruction. However, no method of 
            transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">5. Cookies</h2>
          <p className="text-gray-600 mb-6">
            We use cookies and similar tracking technologies to enhance your experience on our website. 
            You can control cookie settings through your browser preferences.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">6. Your Rights</h2>
          <p className="text-gray-600 mb-6">
            You have the right to access, update, or delete your personal information. You may also 
            opt out of receiving promotional communications from us at any time.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">7. Contact Us</h2>
          <p className="text-gray-600 mb-6">
            If you have any questions about this Privacy Policy, please contact us at 
            privacy@drssportsglobal.com or through our contact page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
