import React from 'react';

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-drs-gray mb-8">Disclaimer</h1>
        <p className="text-gray-600 mb-8">Last updated: January 1, 2024</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-drs-gray mb-4">1. General Information</h2>
          <p className="text-gray-600 mb-6">
            The information on this website is provided on an "as is" basis. To the fullest 
            extent permitted by law, DRS Sports Global excludes all representations, warranties, 
            conditions and terms relating to our website and the use of this website.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">2. Product Information</h2>
          <p className="text-gray-600 mb-6">
            While we strive to provide accurate product information, we make no warranties 
            about the completeness, reliability, or accuracy of any product descriptions, 
            images, or specifications. Product images are for illustrative purposes only.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">3. Limitation of Liability</h2>
          <p className="text-gray-600 mb-6">
            In no event shall DRS Sports Global, its directors, employees, partners, agents, 
            suppliers, or affiliates be liable for any indirect, incidental, special, 
            consequential, or punitive damages arising out of your access to or use of our website.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">4. External Links</h2>
          <p className="text-gray-600 mb-6">
            Our website may contain links to external sites that are not operated by us. 
            We have no control over the content and practices of these sites and cannot 
            accept responsibility or liability for their respective privacy policies.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">5. Sports Safety</h2>
          <p className="text-gray-600 mb-6">
            Sports activities carry inherent risks. While our equipment is designed for 
            safety, we cannot guarantee that using our products will prevent injury. 
            Users should always follow proper safety guidelines and use appropriate protective gear.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">6. Professional Advice</h2>
          <p className="text-gray-600 mb-6">
            The information on this website is not intended as professional advice. 
            For specific guidance regarding sports equipment selection or training, 
            please consult with qualified professionals.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">7. Changes to Disclaimer</h2>
          <p className="text-gray-600 mb-6">
            We reserve the right to modify this disclaimer at any time. Changes will be 
            effective immediately upon posting to the website. Your continued use of the 
            website constitutes acceptance of any changes.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">8. Governing Law</h2>
          <p className="text-gray-600 mb-6">
            This disclaimer is governed by and construed in accordance with the laws of 
            the United States. Any disputes arising from this disclaimer will be subject 
            to the exclusive jurisdiction of the courts in the United States.
          </p>

          <h2 className="text-2xl font-semibold text-drs-gray mb-4">9. Contact Information</h2>
          <p className="text-gray-600 mb-6">
            If you have any questions about this disclaimer, please contact us at 
            legal@drssportsglobal.com or through our contact page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
