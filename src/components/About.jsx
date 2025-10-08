import React, { useState } from 'react';

const About = () => {
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openLearnMoreModal = () => {
    setShowLearnMoreModal(true);
  };

  const closeLearnMoreModal = () => {
    setShowLearnMoreModal(false);
  };
  const stats = [
    { number: '500+', label: 'Pets Adopted' },
    { number: '15+', label: 'Years Experience' },
    { number: '50+', label: 'Volunteers' },
    { number: '98%', label: 'Success Rate' }
  ];

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Loving Care',
      description: 'Every pet receives the love and attention they deserve while waiting for their forever home.'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Health Guarantee',
      description: 'All pets are fully vaccinated, spayed/neutered, and receive comprehensive health checks.'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Expert Support',
      description: 'Our experienced team provides ongoing support and guidance throughout the adoption process.'
    }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About PetRescue
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're a dedicated team of animal lovers committed to finding loving homes 
            for pets in need. Our mission is to create lasting bonds between pets and families.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Our Story
            </h3>
            <p className="text-gray-600 mb-4">
              Founded in 2009, PetRescue began as a small group of volunteers who couldn't 
              bear to see animals in need. What started as weekend rescue efforts has grown 
              into a comprehensive adoption center that has helped over 500 pets find their 
              forever homes.
            </p>
            <p className="text-gray-600 mb-6">
              We believe every pet deserves a second chance at happiness. Our team works 
              tirelessly to ensure each animal receives proper care, medical attention, and 
              the love they need while waiting for their perfect family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={openLearnMoreModal}
                className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Learn More
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border-2 border-primary-600 text-primary-600 hover:bg-primary-50 font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Volunteer
              </button>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop"
              alt="Happy family with adopted pet"
              className="rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Happy Families</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="text-primary-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-primary-50 rounded-lg p-8">
          <div className="text-center">
            <div className="text-primary-600 mb-4">
              <svg className="mx-auto h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            <blockquote className="text-lg text-gray-700 mb-4 italic">
              "Adopting Buddy from PetRescue was the best decision we ever made. 
              The staff was incredibly helpful throughout the entire process, and 
              Buddy has brought so much joy to our family."
            </blockquote>
            <div className="text-gray-600">
              <div className="font-semibold">Sarah Johnson</div>
              <div className="text-sm">Happy Adopter</div>
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Modal */}
      {showLearnMoreModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={closeLearnMoreModal}></div>
          
          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={closeLearnMoreModal}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">About PetRescue</h2>
                  <p className="text-lg text-gray-600">Learn more about our mission, values, and impact</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Mission & Values */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                    <p className="text-gray-600 mb-6">
                      PetRescue is dedicated to rescuing, rehabilitating, and rehoming animals in need. 
                      We believe every pet deserves a loving home and work tirelessly to make that happen.
                    </p>
                    
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Our Values</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Compassion for all animals</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Transparency in all operations</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Community involvement</span>
                      </li>
                      <li className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Lifelong commitment to adopted pets</span>
                      </li>
                    </ul>
                  </div>

                  {/* Impact & Programs */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Impact</h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 bg-primary-50 rounded-lg">
                        <div className="text-2xl font-bold text-primary-600">500+</div>
                        <div className="text-sm text-gray-600">Pets Adopted</div>
                      </div>
                      <div className="text-center p-4 bg-primary-50 rounded-lg">
                        <div className="text-2xl font-bold text-primary-600">98%</div>
                        <div className="text-sm text-gray-600">Success Rate</div>
                      </div>
                      <div className="text-center p-4 bg-primary-50 rounded-lg">
                        <div className="text-2xl font-bold text-primary-600">50+</div>
                        <div className="text-sm text-gray-600">Volunteers</div>
                      </div>
                      <div className="text-center p-4 bg-primary-50 rounded-lg">
                        <div className="text-2xl font-bold text-primary-600">15+</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                    </div>
                    
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">
                    Ready to make a difference? Join our mission to help pets find their forever homes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => {
                        closeLearnMoreModal();
                        scrollToSection('pets');
                      }}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                      Browse Available Pets
                    </button>
                    <button 
                      onClick={() => {
                        closeLearnMoreModal();
                        scrollToSection('contact');
                      }}
                      className="border-2 border-primary-600 text-primary-600 hover:bg-primary-50 font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                      Get Involved
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
