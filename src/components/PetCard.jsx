import React from 'react';

const PetCard = ({ pet, onClick }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'dog':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'cat':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'dog':
        return 'bg-blue-100 text-blue-800';
      case 'cat':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      {/* Pet Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(pet.type)}`}>
            {getTypeIcon(pet.type)}
            <span className="ml-1 capitalize">{pet.type}</span>
          </span>
        </div>
        {pet.specialNeeds && (
          <div className="absolute top-2 left-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
              Special Needs
            </span>
          </div>
        )}
      </div>

      {/* Pet Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{pet.name}</h3>
          <span className="text-sm text-gray-500">{pet.age}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-2">{pet.breed}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {pet.location}
        </div>

        {/* Pet Traits */}
        <div className="flex flex-wrap gap-1 mb-3">
          {pet.goodWithKids && (
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-100 text-green-800">
              Kids
            </span>
          )}
          {pet.goodWithDogs && (
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
              Dogs
            </span>
          )}
          {pet.goodWithCats && (
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
              Cats
            </span>
          )}
        </div>

        {/* Adoption Fee */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-primary-600">
            ${pet.adoptionFee}
          </span>
          <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetCard;
